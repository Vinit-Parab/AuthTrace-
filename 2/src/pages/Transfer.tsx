import React, { useState, useRef, useEffect } from "react";
import { Upload, QrCode, Share2, FileText, AlertCircle } from "lucide-react";
import QRCode from "qrcode.react";
import { useAuth } from "../context/AuthContext";
import { useSocket } from "../context/SocketContext";
import LoadingSpinner from "../components/LoadingSpinner";

interface TransferData {
  id: string;
  fileName: string;
  fileSize: number;
  fileHash: string;
  status: string;
}

const Transfer: React.FC = () => {
  const { user } = useAuth();
  const { socket } = useSocket();

  const [file, setFile] = useState<File | null>(null);
  const [transfer, setTransfer] = useState<TransferData | null>(null);
  const [step, setStep] = useState<
    "upload" | "qr" | "connecting" | "transferring"
  >("upload");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [connectionStatus, setConnectionStatus] = useState("");
  const [progress, setProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // 🔹 Cleanup socket listeners
  useEffect(() => {
    if (!socket) return;

    const handleUserJoined = (userData: any) => {
      setConnectionStatus(`Receiver connected: ${userData.userEmail}`);
      setStep("connecting");
    };

    const handleRoomReady = () => {
      setStep("transferring");
      if (transfer?.id) {
        startFileTransfer(transfer.id);
      }
    };

    socket.on("user-joined", handleUserJoined);
    socket.on("room-ready", handleRoomReady);

    return () => {
      socket.off("user-joined", handleUserJoined);
      socket.off("room-ready", handleRoomReady);
    };
  }, [socket, transfer]);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setError("");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const createTransfer = async () => {
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("sharechain_token");
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/transfer/upload`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        // Join WebRTC room as sender
        if (socket) {
          socket.emit("join-transfer", {
            transferId: data.transfer.id,
            userEmail: user?.email,
            role: "sender",
          });
        }

        setTransfer(data.transfer);
        setStep("qr");
      } else {
        setError(data.error || "Failed to create transfer");
      }
    } catch (error) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const startFileTransfer = (transferId: string) => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 10;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        completeTransfer(transferId);
      }
      setProgress(currentProgress);
    }, 300);
  };

  const completeTransfer = async (transferId: string) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/transfer/${transferId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: "completed",
          }),
        }
      );

      if (response.ok) {
        setConnectionStatus("Transfer completed successfully!");
        if (socket) {
          socket.emit("transfer-complete", { transferId });
        }
      }
    } catch (error) {
      console.error("Failed to complete transfer:", error);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
    );
  };

  // 🔹 IMPORTANT: Make QR JSON with transferId (to match Receiver)
const getQRValue = () => {
  if (!transfer?.id) return '';
  return `${window.location.origin}/receive/${transfer.id}`;
};

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <div className="p-3 bg-gradient-to-r from-blue-100 to-teal-100 rounded-xl w-fit mx-auto mb-4">
            <Upload className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Send Files Securely
          </h1>
          <p className="text-gray-600">
            Upload a file and generate a QR code for the receiver
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center space-x-2">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        {/* Upload Step */}
        {step === "upload" && (
          <div className="space-y-6">
            {!file ? (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
              >
                <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-lg text-gray-600 mb-2">
                  Drop your file here or click to browse
                </p>
                <p className="text-sm text-gray-500">
                  Maximum file size: 100MB
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const selectedFile = e.target.files?.[0];
                    if (selectedFile) handleFileSelect(selectedFile);
                  }}
                />
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      {file.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                  <button
                    onClick={() => setFile(null)}
                    className="text-red-500 hover:text-red-700 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}

            {file && (
              <button
                onClick={createTransfer}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:transform-none"
              >
                {loading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <QrCode className="w-5 h-5" />
                )}
                <span>
                  {loading ? "Creating Transfer..." : "Generate QR Code"}
                </span>
              </button>
            )}
          </div>
        )}

        {/* QR Step */}
        {step === "qr" && transfer && (
          <div className="text-center space-y-6">
            <div className="bg-white p-6 rounded-xl border-2 border-gray-100 inline-block">
              <QRCode
                value={getQRValue()}
                size={200}
                level="M"
                includeMargin={true}
              />
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-gray-800">
                Share this QR code with the receiver
              </h3>
              <p className="text-sm text-gray-600">
                File: {transfer.fileName} ({formatFileSize(transfer.fileSize)})
              </p>
              <p className="text-xs text-gray-500 font-mono bg-gray-100 p-2 rounded">
                Transfer ID: {transfer.id}
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  navigator.share?.({
                    title: "ShareChain File Transfer",
                    text: `Receive my file: ${transfer.fileName}`,
                    url: getQRValue(),
                  });
                }}
                className="flex-1 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Link</span>
              </button>
              <button
                onClick={() => {
                  setFile(null);
                  setTransfer(null);
                  setStep("upload");
                  setError("");
                  setProgress(0);
                  setConnectionStatus("");
                }}
                className="flex-1 py-3 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors"
              >
                Start Over
              </button>
            </div>

            <p className="text-sm text-gray-500">
              Waiting for receiver to scan the QR code...
            </p>
          </div>
        )}

        {/* Connecting / Transferring */}
        {(step === "connecting" || step === "transferring") && (
          <div className="text-center space-y-6">
            <div className="p-6">
              {step === "connecting" ? (
                <div className="animate-pulse">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <QrCode className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800">
                    Establishing Connection
                  </h3>
                </div>
              ) : (
                <div>
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800">
                    Transferring File
                  </h3>
                  <div className="mt-4">
                    <div className="bg-gray-200 rounded-full h-3 mb-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-teal-500 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                    <p className="text-sm text-gray-600">
                      {Math.round(progress)}% complete
                    </p>
                  </div>
                </div>
              )}
            </div>

            {connectionStatus && (
              <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg">
                {connectionStatus}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Transfer;

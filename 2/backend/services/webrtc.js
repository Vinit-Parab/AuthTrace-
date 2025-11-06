const connectedUsers = new Map();
const rooms = new Map();

export const setupWebRTC = (io) => {
  io.on('connection', (socket) => {
    console.log('🔗 User connected:', socket.id);

    // Join transfer room
    socket.on('join-transfer', (data) => {
      const { transferId, userEmail, role } = data;
      
      socket.join(transferId);
      
      // Store user info
      connectedUsers.set(socket.id, {
        transferId,
        userEmail,
        role // 'sender' or 'receiver'
      });

      // Initialize room if not exists
      if (!rooms.has(transferId)) {
        rooms.set(transferId, {
          sender: null,
          receiver: null,
          status: 'waiting'
        });
      }

      const room = rooms.get(transferId);
      room[role] = {
        socketId: socket.id,
        userEmail
      };

      // Notify room about new user
      socket.to(transferId).emit('user-joined', {
        userEmail,
        role
      });

      // If both users are present, enable connection
      if (room.sender && room.receiver) {
        room.status = 'ready';
        io.to(transferId).emit('room-ready', {
          sender: room.sender.userEmail,
          receiver: room.receiver.userEmail
        });
      }

      console.log(`👤 User ${userEmail} joined transfer ${transferId} as ${role}`);
    });

    // WebRTC signaling
    socket.on('offer', (data) => {
      const { transferId, offer } = data;
      socket.to(transferId).emit('offer', {
        offer,
        from: socket.id
      });
    });

    socket.on('answer', (data) => {
      const { transferId, answer } = data;
      socket.to(transferId).emit('answer', {
        answer,
        from: socket.id
      });
    });

    socket.on('ice-candidate', (data) => {
      const { transferId, candidate } = data;
      socket.to(transferId).emit('ice-candidate', {
        candidate,
        from: socket.id
      });
    });

    // File transfer progress
    socket.on('transfer-progress', (data) => {
      const { transferId, progress } = data;
      socket.to(transferId).emit('transfer-progress', progress);
    });

    // File transfer completed
    socket.on('transfer-complete', (data) => {
      const { transferId } = data;
      socket.to(transferId).emit('transfer-complete');
      
      // Clean up room
      rooms.delete(transferId);
      console.log(`✅ Transfer ${transferId} completed`);
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      const userInfo = connectedUsers.get(socket.id);
      if (userInfo) {
        const { transferId, userEmail, role } = userInfo;
        
        // Notify room about user leaving
        socket.to(transferId).emit('user-left', {
          userEmail,
          role
        });

        // Clean up room data
        const room = rooms.get(transferId);
        if (room) {
          room[role] = null;
          if (!room.sender && !room.receiver) {
            rooms.delete(transferId);
          }
        }

        connectedUsers.delete(socket.id);
        console.log(`👤 User ${userEmail} disconnected from transfer ${transferId}`);
      }
    });
  });
};
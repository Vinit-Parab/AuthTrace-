import React, { useEffect, useState } from 'react';
import { QrReader } from 'react-qr-reader';

const QrScanner = (props) => {
  const [data, setData] = useState('');
  const { passData } = props;

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    console.info(data);
    passData(data);
  }, [data, passData]);

  return (
    <>
      <QrReader
        onResult={(result, error) => {
          if (result) {
            setData(result?.text);
          }

          // if (error) {
          //   console.info(error);
          // }
        }}
        style={{ width: '100%' }}
      />
    </>
  );
};

export default QrScanner;
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Wifi, WifiOff, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export function MobileSyncDock() {
  const [isConnected, setIsConnected] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [deviceName, setDeviceName] = useState('');

  const handleConnect = () => {
    if (isConnected) {
      setIsConnected(false);
      setDeviceName('');
      return;
    }
    setShowQR(true);
  };

  const simulateConnect = () => {
    const devices = ['iPhone 15 Pro', 'Pixel 8', 'Galaxy S24', 'OnePlus 12'];
    setDeviceName(devices[Math.floor(Math.random() * devices.length)]);
    setIsConnected(true);
    setShowQR(false);
  };

  return (
    <>
      <div className="fixed bottom-6 left-6 z-50">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleConnect}
          className="flex items-center gap-3 bg-surface px-4 py-2.5 rounded-full shadow-elevated border border-border"
        >
          <Smartphone className="w-4 h-4 text-muted-foreground" />
          {isConnected ? (
            <>
              <span className="text-xs font-medium">{deviceName} Connected</span>
              <div className="h-1.5 w-1.5 rounded-full bg-accent-success" />
            </>
          ) : (
            <>
              <span className="text-xs font-medium text-muted-foreground">Connect Mobile</span>
              <WifiOff className="w-3 h-3 text-muted-foreground" />
            </>
          )}
        </motion.button>
      </div>

      <AnimatePresence>
        {showQR && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm" onClick={() => setShowQR(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-surface rounded-xl shadow-elevated p-8 max-w-sm w-full mx-4"
            >
              <button
                onClick={() => setShowQR(false)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-2">
                  <Wifi className="w-5 h-5 text-primary" />
                  <h3 className="text-sm font-medium">Scan to Connect</h3>
                </div>
                <p className="text-xs text-muted-foreground">
                  Open the companion app on your phone and scan this QR code to use it as a remote microphone.
                </p>
                <div className="flex justify-center py-4">
                  <div className="bg-background p-4 rounded-lg">
                    <QRCodeSVG
                      value={`${window.location.origin}/mobile-sync?session=${crypto.randomUUID()}`}
                      size={180}
                      level="M"
                    />
                  </div>
                </div>
                <button
                  onClick={simulateConnect}
                  className="w-full bg-primary text-primary-foreground text-xs font-medium py-2.5 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Simulate Connection (Demo)
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

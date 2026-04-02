import { RouterProvider } from 'react-router-dom';
import { router } from './routes.tsx';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'sonner';


export default function App() {
  return (
    <div className="bg-[#0D0D0F] min-h-screen selection:bg-nexus-green selection:text-black">
      <Toaster position="top-right" richColors theme="dark" />

      <AnimatePresence mode="wait">
        <RouterProvider router={router} />
      </AnimatePresence>
    </div>
  );
}
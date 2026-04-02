import { Outlet } from 'react-router';
import { Header } from './Header';
import { CommandPalette } from './CommandPalette';

export function Layout() {
  return (
    /* Using 'flex flex-col' ensures that if you add a footer later, 
       it stays at the bottom even on short pages.
    */
    <div className="min-h-screen bg-[#0D0D0F] text-[#F5F5F5] selection:bg-[#22C55E]/30 flex flex-col">

      {/* The Header is 'fixed' (defined inside the Header component), 
         so it doesn't take up space in the document flow. 
      */}
      <Header />

      {/* Main content area. 
         Note: No 'pt-20' here because we want the Hero image 
         to bleed behind the transparent header. 
      */}
      <main className="flex-grow relative w-full overflow-x-hidden">
        <Outlet />
      </main>

      {/* Global scroll-to-top or Footer components would go here.
      */}

      {/* Accessibility/Utility: Ensure the scrollbar-hide utility 
         from your index.css is available globally.
      */}
      <CommandPalette />
    </div>
  );
}
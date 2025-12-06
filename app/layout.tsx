
import React from 'react';
import "../app/globals.css"
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {


  return (
    <html>
      <head/>
        <body className="bg-slate-50 text-slate-800  font-sans max-h-full">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
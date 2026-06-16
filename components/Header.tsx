import Link from 'next/link';
import React from 'react';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="text-2xl">🔒</div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">SecureFlow</h1>
              <p className="text-xs text-gray-600">Secure Deployment Platform</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Dashboard
            </Link>
            <Link
              href="/deployments"
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Deployments
            </Link>
            <Link
              href="/security/queue"
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Security Queue
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-600 hover:text-gray-900">🔔</button>
            <button className="p-2 text-gray-600 hover:text-gray-900">⚙️</button>
            <button className="p-2 text-gray-600 hover:text-gray-900">👤</button>
          </div>
        </div>
      </div>
    </header>
  );
}

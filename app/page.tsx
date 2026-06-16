import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Secure & Fast Deployments
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Reduce deployment time from 48 hours to 3 hours while maintaining security standards.
            Trusted by development and security teams.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              <div>
                <h3 className="font-semibold text-gray-900">50% Faster Deployments</h3>
                <p className="text-sm text-gray-600">Automated pre-deployment security checks</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">🤖</span>
              <div>
                <h3 className="font-semibold text-gray-900">AI-Powered Filtering</h3>
                <p className="text-sm text-gray-600">Eliminate false positives automatically</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">🔒</span>
              <div>
                <h3 className="font-semibold text-gray-900">Security Maintained</h3>
                <p className="text-sm text-gray-600">No compromise on security standards</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">👥</span>
              <div>
                <h3 className="font-semibold text-gray-900">Better Collaboration</h3>
                <p className="text-sm text-gray-600">Transparent communication between teams</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Link href="/dashboard">
              <Button>Go to Dashboard →</Button>
            </Link>
            <Button variant="secondary">Learn More</Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-4xl font-bold text-blue-600">94%</div>
            <p className="text-sm text-gray-600 mt-2">Faster Deployments</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-4xl font-bold text-green-600">67%</div>
            <p className="text-sm text-gray-600 mt-2">Less Review Time</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-4xl font-bold text-amber-600">85%</div>
            <p className="text-sm text-gray-600 mt-2">AI Accuracy</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="text-4xl font-bold text-purple-600">3h</div>
            <p className="text-sm text-gray-600 mt-2">Avg Deploy Time</p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-20">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          How SecureFlow Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              icon: '🚀',
              title: 'Deploy',
              description: 'Click deploy and let SecureFlow handle security verification',
            },
            {
              icon: '🔍',
              title: 'Scan',
              description: 'Automated SAST, DAST, and container security checks run instantly',
            },
            {
              icon: '🤖',
              title: 'Filter',
              description: 'AI removes false positives, only real risks remain',
            },
            {
              icon: '✅',
              title: 'Deploy',
              description: 'Get instant approval or minimal review needed from security team',
            },
          ].map((step, i) => (
            <div key={i} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="text-4xl mb-4">{step.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

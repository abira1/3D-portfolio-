import { Suspense, lazy } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

export function SplineScene({ scene, className }) {
  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-cyan-400 text-lg">Loading 3D...</div>
        </div>
      }
    >
      <Spline scene={scene} className={className} />
    </Suspense>
  );
}
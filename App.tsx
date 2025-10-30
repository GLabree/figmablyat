import { BakeryLandingPage } from './components/BakeryLandingPage';

export default function App() {
  const sizes = [
    { width: 1200, label: '1200w light', scale: 0.19 },
    { width: 992, label: '992w light', scale: 0.19 },
    { width: 768, label: '768w light', scale: 0.19 },
    { width: 576, label: '576w light', scale: 0.19 },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Cake Shop Landing Page</h1>
        <p className="text-gray-600">Адаптивний макет у 4 розмірах</p>
      </div>

      <div className="overflow-x-auto overflow-y-visible pb-8">
        <div className="flex gap-6 items-start pb-4" style={{ minWidth: 'max-content' }}>
          {sizes.map((size) => (
            <div key={size.width} className="flex-shrink-0 overflow-visible" style={{ width: `${size.width * size.scale}px` }}>
              <div className="mb-4 text-center">
                <span className="inline-block bg-white px-4 py-2 rounded-lg shadow-sm text-gray-700">
                  {size.label}
                </span>
              </div>
              <div 
                className="origin-top-left overflow-visible"
                style={{
                  transform: `scale(${size.scale})`,
                  width: `${size.width}px`,
                }}
              >
                <div className="bg-white rounded-lg shadow-2xl border-2 border-gray-300 overflow-hidden">
                  <BakeryLandingPage width={size.width} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

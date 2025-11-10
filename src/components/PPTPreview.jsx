import { Download } from "lucide-react";

const PPTPreview = ({ slideData, pptPath }) => {
  if (!slideData) return null;

  return (
    <div className="border-t mt-4 pt-4">
      <h2 className="text-lg font-semibold mb-3 text-gray-700">📊 Slide Preview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {slideData.slides.map((slide, index) => (
          <div
            key={index}
            className="border rounded-xl p-4 shadow-sm bg-white hover:shadow-md transition"
          >
            <h3 className="font-semibold text-blue-700 mb-2">{slide.title}</h3>
            <ul className="list-disc list-inside text-gray-700">
              {slide.content.map((item, i) => (
                <li key={i} className="text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {pptPath && (
        <div className="mt-4">
          <a
            href={`http://localhost:5000/${pptPath}`}
            download
            className="inline-flex items-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            <Download size={18} className="mr-2" />
            Download PPT
          </a>
        </div>
      )}
    </div>
  );
};

export default PPTPreview;

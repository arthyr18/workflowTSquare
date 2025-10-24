export default function RightPanel() {
  return (
    <aside className="w-80 h-screen border-l bg-white p-6">
      <h3 className="text-lg font-semibold mb-4">Properties</h3>
      <div className="space-y-4">
        <div>
          <label className="text-sm text-gray-600">Node Name</label>
          <input
            type="text"
            placeholder="Enter name"
            className="w-full border rounded px-2 py-1 mt-1"
          />
        </div>
        <div>
          <label className="text-sm text-gray-600">Description</label>
          <textarea
            placeholder="Enter description"
            className="w-full border rounded px-2 py-1 mt-1"
          />
        </div>
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Save
        </button>
      </div>
    </aside>
  );
}

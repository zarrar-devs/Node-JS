export function Create() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <form className="w-full max-w-lg space-y-6 rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="text-2xl font-bold text-gray-800">
          Create Post
        </h1>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Upload Image
          </label>

          <input
            type="file"
            accept="image/*"
            className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-gray-50 text-sm text-gray-700 file:mr-4 file:cursor-pointer file:border-0 file:bg-gray-800 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-gray-700"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Caption
          </label>

          <input
            type="text"
            placeholder="Write a caption..."
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
        >
          Create Post
        </button>
      </form>
    </section>
  );
}
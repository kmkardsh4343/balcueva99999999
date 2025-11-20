export default function Hobbies() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-6 text-center py-32 px-16 bg-white dark:bg-black max-w-3xl w-full">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Hobbies
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          This is the hobbies page. Add your hobbies content here.
        </p>
      </main>
    </div>
  );
}

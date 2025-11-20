export default function Hobbies() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-6 text-center py-32 px-16 bg-white dark:bg-black max-w-3xl w-full">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Hobbies
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          One of my favorite hobbies is playing basketball. I enjoy the thrill of the game, the teamwork, and the physical challenge it provides. Whether shooting hoops at the park or playing in a pickup game, it's a great way to stay active and have fun.
        </p>
      </main>
    </div>
  );
}

export default function HeroContent() {
  return (
    <div className="relative z-20 flex flex-col items-center text-center px-4">
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white">
        白白白
      </h1>
      <p className="mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-400 font-mono">
        全栈工程师
      </p>
      <p className="mt-3 max-w-md text-sm sm:text-base text-gray-500 dark:text-gray-400">
        专注于构建高性能 Web 应用，热爱开源与技术创新
      </p>
      <a
        href="#projects"
        className="mt-8 inline-flex items-center justify-center rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-700 dark:bg-cyan-500 dark:text-gray-950 dark:hover:bg-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 dark:focus-visible:ring-cyan-400"
      >
        查看我的项目
      </a>
    </div>
  )
}

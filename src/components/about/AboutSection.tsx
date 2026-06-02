const PLACEHOLDER_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='38' r='18' fill='%239ca3af'/%3E%3Cellipse cx='50' cy='78' rx='28' ry='22' fill='%239ca3af'/%3E%3C/svg%3E"

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          关于我
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-8 items-start">
          {/* Photo */}
          <div className="mx-auto w-48 md:w-full max-w-xs">
            <img
              src="/my-website/images/avatar.jpg"
              alt="个人照片"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = PLACEHOLDER_SVG
              }}
              className="w-full aspect-square rounded-2xl object-cover shadow-lg"
            />
          </div>

          {/* Bio text */}
          <div className="space-y-4 text-gray-700 dark:text-gray-300 max-w-prose">
            <p>
              我是一名全栈工程师，拥有多年 Web 开发经验。我从大学时期开始接触编程，
              被代码创造事物的能力深深吸引，从此踏上了软件开发的旅程。
            </p>
            <p>
              我的技术栈涵盖前端（React、TypeScript、Vue）和后端（Node.js、Python），
              同时对云原生架构和 DevOps 实践充满热情。我相信技术应该服务于人，
              每一行代码都应该为用户创造价值。
            </p>
            <p>
              工作之外，我是一个开源贡献者和技术写作者。闲暇时喜欢探索新技术、
              阅读科幻小说，也会在社区分享自己的学习心得。如果你对我的工作感兴趣，
              欢迎查看我的项目或与我联系。
            </p>
          </div>
        </div>

        {/* Brand tag */}
        <div className="mt-10 text-center">
          <span className="inline-block rounded-full px-5 py-2 text-sm font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900">
            小白之家
          </span>
        </div>
      </div>
    </section>
  )
}

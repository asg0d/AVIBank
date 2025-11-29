import { ChatWindow } from "@/components/chat-window"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Demo page content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">AVIBANK AI Чат-бот</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Интеллектуальный помощник, который отвечает на ваши вопросы в реальном времени. Нажмите на иконку чата в
            правом нижнем углу, чтобы начать диалог.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Мгновенные ответы</h3>
            <p className="text-muted-foreground text-sm">
              AI отвечает в реальном времени с потоковой генерацией текста
            </p>
          </div>

          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-4">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2">OpenAI GPT</h3>
            <p className="text-muted-foreground text-sm">Интеграция с мощной моделью GPT-4o для точных ответов</p>
          </div>

          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-4">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="font-semibold text-foreground mb-2">Адаптивный дизайн</h3>
            <p className="text-muted-foreground text-sm">
              Отлично работает на любых устройствах — от мобильных до десктопа
            </p>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-card p-8 rounded-3xl border border-border">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Как использовать?</h2>
          <ol className="space-y-3 text-muted-foreground">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                1
              </span>
              <span>Нажмите на иконку чата в правом нижнем углу экрана</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                2
              </span>
              <span>Введите ваш вопрос в текстовое поле</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                3
              </span>
              <span>Нажмите кнопку отправки или Enter для получения ответа</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                4
              </span>
              <span>При необходимости свяжитесь с оператором через кнопку «Оператор»</span>
            </li>
          </ol>
        </div>
      </div>

      {/* Chat widget */}
      <ChatWindow />
    </main>
  )
}

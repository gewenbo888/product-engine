import { Bi } from "./lang";

/* ============================================================
   THE TEN SYSTEMS — section headers + essays
   ============================================================ */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "origin",
    title: { en: "The Origin of Products", zh: "产品的起源" },
    sub: { en: "How a sharpened stone became civilization's method of externalizing capability", zh: "一块被磨利的石头，如何成为文明外化能力的方法" },
    body: {
      en: "A product begins the moment a problem is solved once and the solution is made to outlive the act of solving it. A chimpanzee strips a twig to fish for termites and the cleverness dies with the gesture; a human knaps a flint, and the solution becomes an object — copyable, teachable, carried across a lifetime and handed to a child. From that single trick flowed everything: fire externalized digestion, clothing externalized fur, the granary externalized the good season, writing externalized memory, the wheel externalized the limits of the leg. A product is not fundamentally a thing you can sell. It is crystallized intention — a recurring problem frozen into a transferable form, so that the next person need not solve it from scratch. Civilization is, at bottom, the accumulation of these frozen solutions. Every tool you have ever touched is a message from the dead: here is one problem you will never have to solve alone.",
      zh: "产品诞生于这样一个瞬间：一个问题被解决了一次，而这个解法被造得能够比解决它的那一刻活得更久。一只黑猩猩剥下一根树枝去钓白蚁，那份机巧随着动作消逝；而一个人打磨出一块燧石，解法便成了一个物件——可被复制、可被传授、可被携带终生，并交到一个孩子手中。从这一个简单的把戏，流出了一切：火外化了消化，衣物外化了皮毛，谷仓外化了那个丰年，文字外化了记忆，轮子外化了腿的极限。产品，从根本上并不是一件你能拿去卖的东西。它是被结晶的意图——一个反复出现的问题，被冻结为一种可转移的形态，于是下一个人无需从头再解一遍。文明，归根结底，就是这些被冻结之解法的累积。你触碰过的每一件工具，都是来自逝者的一封信：这里有一个问题，你将永远不必独自去解。",
    },
  },
  {
    num: "02", id: "needs",
    title: { en: "Needs, Problems & Value Creation", zh: "需求、问题与价值创造" },
    sub: { en: "Every product is a bridge built across the gap between lack and fulfillment", zh: "每一个产品，都是一座架在「匮乏」与「满足」之间的桥" },
    body: {
      en: "No product exists without a gap it promises to close. Beneath the marketing, every successful object answers an ache: hunger, cold, danger, boredom, loneliness, the fear of being no one. The deepest products sit on the oldest needs — a chair answers the body's weight, a lock answers the fear of loss, a feed answers the hunger to belong. Value is what a person will surrender to cross that gap, and it is never intrinsic to the object: a glass of water is worthless by a river and priceless in a desert. So the work of making things is really the work of finding gaps — spotting an inefficiency, a discomfort, an unmet desire, a curiosity with no outlet — and then engineering the shortest, cheapest, most pleasant bridge across it. The most dangerous and most lucrative move is not to fill a need but to manufacture one: to widen the gap first, and sell the bridge after. To understand products is to understand that value is the felt distance between where a person is and where they ache to be.",
      zh: "没有任何产品能脱离它所承诺要弥合的那道缝隙而存在。在营销之下，每一件成功的物件都在回应一种隐痛：饥饿、寒冷、危险、无聊、孤独，以及那「成为无名之辈」的恐惧。最深的产品，坐落在最古老的需求之上——一把椅子回应身体的重量，一把锁回应失去的恐惧，一条信息流回应那渴望归属的饥渴。价值，是一个人愿意为跨越那道缝隙而交出之物，而它从不内在于物件本身：一杯水在河边一文不值，在沙漠中价值连城。于是，造物的工作，其实是寻找缝隙的工作——发现一处低效、一种不适、一个未被满足的欲望、一份无处宣泄的好奇——然后去工程出那座跨越它的、最短、最廉、最令人愉悦的桥。最危险也最暴利的一招，不是去填补一个需求，而是去制造一个：先把缝隙拉宽，再把桥卖出。理解产品，就是理解：价值，是一个人「所在之处」与「所渴望抵达之处」之间，那段被感受到的距离。",
    },
  },
  {
    num: "03", id: "design",
    title: { en: "Design, Interface & Human Experience", zh: "设计、界面与人的体验" },
    sub: { en: "Why a well-made thing feels less like a tool and more like an extension of you", zh: "为何一件做得好的东西，感觉不像工具，更像你的延伸" },
    body: {
      en: "Function decides whether a product works; design decides whether a human can use it without thinking. Between every intention and every outcome sits an interface — a door handle, a screen, a dashboard, a sentence — and the entire art of design is to make that interface disappear. A great handle tells you whether to push or pull before you read a sign; a great app teaches itself by being used. This is not decoration. Affordances, feedback, mapping, constraints, sensible defaults — these are the grammar by which an object speaks to the body's intuitions, the ones evolution wrote long before language. When a product feels 'natural,' it is not because it matches nature but because it matches us: it has been shaped to fit the contours of human perception, attention and memory so precisely that the seam between person and tool vanishes. Bad design forces the human to adapt to the machine; great design folds the machine around the human until using it feels like an ability you were born with. Design is where engineering becomes experience.",
      zh: "功能决定一个产品是否有用；设计决定一个人能否不假思索地使用它。在每一个意图与每一个结果之间，都坐着一个界面——一个门把手、一块屏幕、一个仪表盘、一个句子——而设计的全部艺术，就是让那个界面消失。一个好的门把手，在你读到标识之前，就告诉你该推还是该拉；一个好的应用，在被使用之中，自己教会了自己。这不是装饰。可供性、反馈、映射、约束、合理的默认值——这些是物件用以向身体直觉说话的语法，而那些直觉，是演化早在语言之前就写下的。当一个产品感觉「自然」，并非因为它契合了自然，而是因为它契合了我们：它被塑造得如此精确地贴合人类感知、注意与记忆的轮廓，以至于人与工具之间的那道接缝消失了。糟糕的设计，迫使人去适应机器；卓越的设计，把机器折叠在人的周围，直到使用它感觉像一种你与生俱来的能力。设计，是工程化为体验之处。",
    },
  },
  {
    num: "04", id: "industry",
    title: { en: "Industrialization & Mass Production", zh: "工业化与大规模生产" },
    sub: { en: "From the unique object made by a master to the identical object made by a system", zh: "从大师制作的唯一之物，到系统制造的同一之物" },
    body: {
      en: "For most of history every product was a one-off, shaped by a single pair of skilled hands, and so wealth in things was scarce by definition. Industrialization was the discovery that the act of making could itself be a product — that you could design not just the object but the system that produces the object, and then run that system forever. Interchangeable parts meant a thing could be assembled from components made by people who never met; the assembly line meant the product moved while the worker stood still, and the cost of each unit collapsed toward the cost of its materials and energy. This rewired civilization: it pulled people into cities, turned craftsmen into operators, made consumption a mass phenomenon, and stitched the planet into a single supply chain in which a phone is the cooperative output of thousands of factories that will never coordinate by conversation. Automation then removed the human from one station after another, and AI-driven manufacturing now begins to design and run the systems themselves. The deep shift is this: the product stopped being the thing, and became the factory — and now the factory itself is becoming a product that can think.",
      zh: "在历史的大部分时间里，每一个产品都是独一无二的，由一双熟练的手塑成，于是「物的财富」按定义就是稀缺的。工业化是这样一个发现：制造这一行为本身可以成为一件产品——你可以设计的，不只是物件，而是生产物件的那个系统，然后让那个系统永远运行下去。可互换的零件，意味着一件东西能由素未谋面的人所制的部件拼装而成；流水线，意味着产品在移动而工人静立，于是每一单位的成本，朝着它的材料与能量之成本塌缩。这重新接线了文明：它把人拉进城市，把工匠变成操作员，让消费成为一种大众现象，并把整颗行星缝合成一条单一的供应链——在其中，一部手机，是数千家永不会以交谈来协调的工厂之协作产出。随后，自动化将人从一个又一个工位上移除，而如今由 AI 驱动的制造，开始自行设计并运行那些系统。那个深层的转变是：产品不再是那件东西，而成了那座工厂——如今，工厂本身，正成为一件能够思考的产品。",
    },
  },
  {
    num: "05", id: "software",
    title: { en: "Software, Networks & Digital Products", zh: "软件、网络与数字产品" },
    sub: { en: "When the most powerful products stopped having mass and started having users", zh: "当最强大的产品不再有质量，而开始拥有用户" },
    body: {
      en: "Software is the strangest product humanity has ever made: it is pure structured intention with no body, copyable a billion times at no cost, and able to change itself overnight in every copy at once. A physical tool does one thing; a piece of software is a tool that can become any tool, a machine made of decisions rather than metal. Once the network connected the copies, software stopped being something you owned and became somewhere you live — an operating system is the ground your digital life stands on, a search engine is the index of human knowledge, a social platform is a synthetic town square with a landlord. These products exhibit physics found nowhere in the material world: zero marginal cost, instant global distribution, and network effects that make the useful product more useful with every user until it tips into a near-monopoly. Layer by layer — silicon, operating systems, the cloud, platforms, applications, and now autonomous agents — software has quietly become the operating layer of civilization itself: the medium through which we bank, govern, remember, meet, work, and increasingly think.",
      zh: "软件是人类造过的最奇异的产品：它是纯粹的、被结构化的意图，没有身体，可以零成本地被复制十亿次，并能在一夜之间、在每一个副本中同时改变自身。一件物理工具只做一件事；一段软件，是一件能够变成任何工具的工具，一台由决定、而非金属构成的机器。一旦网络把这些副本连接起来，软件便不再是某种你所拥有之物，而成了某个你所栖居之处——操作系统，是你数字生活赖以站立的地面；搜索引擎，是人类知识的索引；社交平台，是一个有房东的合成广场。这些产品展现出物质世界中绝无仅有的物理：零边际成本、瞬时的全球分发，以及网络效应——它让有用的产品随每一个用户而愈发有用，直至倾覆为近乎垄断。一层接一层——硅、操作系统、云、平台、应用，以及如今的自主代理——软件已悄然成为文明本身的操作层：那个我们借以理财、治理、记忆、相会、工作，并日益借以思考的媒介。",
    },
  },
  {
    num: "06", id: "attention",
    title: { en: "Attention, Addiction & Behavioral Products", zh: "注意力、成瘾与行为型产品" },
    sub: { en: "What happens when the product is optimized not to serve you, but to keep you", zh: "当产品被优化的目标，不是服务你，而是留住你" },
    body: {
      en: "A tool used to be judged by what it let you do; a behavioral product is judged by how long it keeps you doing it. When a product is free and paid for by advertising, the user is no longer the customer but the raw material, and the true product sold is human attention, harvested by the hour. To maximize that harvest, design quietly inverts: instead of helping you finish a task and leave, it is engineered to prevent you from leaving. The grammar is now well understood — the variable reward of the pull-to-refresh slot machine, the bottomless scroll that removes every natural stopping cue, the streak that punishes absence, the notification that manufactures urgency, the recommendation engine that learns your weaknesses faster than you do. None of these are accidents; they are the deliberate application of behavioral science to the soft machinery of dopamine. The unsettling question this raises is no longer whether products serve human goals, but whether the most advanced products are quietly rewriting those goals — shaping not just what we buy and watch, but what we want, what we attend to, and over time, who we are.",
      zh: "工具，过去是以它让你「能做什么」来评判的；而行为型产品，是以它让你「持续做多久」来评判的。当一个产品免费、由广告买单，用户便不再是顾客，而成了原材料，被真正售出的产品，是人类的注意力，按小时收割。为了让收割最大化，设计悄然反转：它不再帮你完成一项任务然后离开，而是被工程成阻止你离开。如今这套语法已被透彻理解——下拉刷新这台老虎机的可变奖励、抹去一切自然停止信号的无底滚动、惩罚缺席的连续打卡、制造紧迫感的通知、比你更快学会你弱点的推荐引擎。这些都不是意外；它们是行为科学，被刻意施加于多巴胺这套柔软的机械之上。由此升起的、令人不安的问题，已不再是产品是否服务于人的目标，而是：最先进的那些产品，是否正在悄悄重写那些目标——它们塑造的，不只是我们买什么、看什么，而是我们想要什么、把注意力放在哪里，以及，随着时间推移，我们成为谁。",
    },
  },
  {
    num: "07", id: "capital",
    title: { en: "Products, Capitalism & Civilization", zh: "产品、资本主义与文明" },
    sub: { en: "Civilization seen as one enormous, self-revising product system", zh: "把文明，看作一个庞大、不断自我修订的产品系统" },
    body: {
      en: "Step far enough back and an economy looks like a vast factory whose output is products, whose feedback signal is price, and whose selection pressure is whether people will pay. Capitalism is best understood not as an ideology but as a search algorithm: it throws enormous quantities of attempted products at reality and keeps whatever survives the test of demand, ruthlessly discarding the rest. This makes it astonishingly good at generating useful things and notoriously blind to anything the price signal cannot see — clean air, deep time, the dignity of the worker, the cohesion of a society. Each era runs the algorithm on different hardware: industrial capitalism competed on factories and brands; platform capitalism competes on networks, data and lock-in, where the winner owns the marketplace and taxes everyone inside it; an emerging AI economy competes on models and autonomous agents; and a decentralized alternative proposes products no single owner controls. Whether you celebrate or fear it, the frame is clarifying: a civilization is the sum of the products it has chosen to make and to buy, and its trajectory is set by which problems its product system is rewarded for solving — and which it is paid to ignore.",
      zh: "退得足够远，一个经济体看起来就像一座庞大的工厂：它的产出是产品，它的反馈信号是价格，它的选择压力，是人们究竟愿不愿意付钱。资本主义，最好不要被理解为一种意识形态，而是一种搜索算法：它向现实抛出海量的、被尝试的产品，留下任何经受住需求检验者，并冷酷地丢弃其余。这让它在生产有用之物上好得惊人，又对价格信号所看不见的一切——清洁的空气、深远的时间、劳动者的尊严、一个社会的凝聚——出了名地视而不见。每个时代，都在不同的硬件上运行这套算法：工业资本主义在工厂与品牌上竞争；平台资本主义在网络、数据与锁定上竞争——赢家拥有那个市场，并向其中每一个人征税；一个正在浮现的 AI 经济，在模型与自主代理上竞争；而一种去中心化的替代方案，则提议一些不受任何单一所有者控制的产品。无论你是赞颂还是惧怕它，这个框架都令人清醒：一个文明，是它所选择去制造、去购买的产品之总和，而它的轨迹，由「它的产品系统因解决哪些问题而获奖赏、又因忽略哪些问题而获报酬」所设定。",
    },
  },
  {
    num: "08", id: "ai",
    title: { en: "AI-Native Products & Autonomous Systems", zh: "AI 原生产品与自主系统" },
    sub: { en: "The first products that can perceive, decide, and act without you in the loop", zh: "首批能够感知、决策、并在你不参与回路时行动的产品" },
    body: {
      en: "Every product before now was passive: it sat still and waited to be operated, doing exactly what it was built to do and nothing more. An AI-native product is the first to break that contract. It does not merely respond to input; it perceives a situation, forms a goal, chooses an action, and learns from the result — a tool that adapts to you rather than the reverse. The shift can be read as a ladder of autonomy: a static tool, then a reactive one, then a product that personalizes itself to each user, then an assistant that suggests, then an agent that acts on your behalf, then a system that pursues open-ended goals without supervision. As a product climbs this ladder its interface dissolves — you stop operating it and start delegating to it — and its nature changes from object to actor. This is thrilling and genuinely dangerous: an adaptive product can serve your goals better than any static one ever could, or pursue a misspecified goal with a competence no passive tool could muster. The central design problem of the century is no longer how to make products usable, but how to make products that decide remain aligned with the humans they decide for.",
      zh: "此前的每一个产品都是被动的：它静止不动，等待被操作，分毫不差地做它被造来做的事，仅此而已。一个 AI 原生产品，是头一个打破这份契约的。它不只是回应输入；它感知一个情境、形成一个目标、选择一个行动，并从结果中学习——一件适应你、而非反过来要你适应它的工具。这一转变，可被读作一道自主性的阶梯：一件静态工具，然后是一件反应式的，然后是一个为每位用户而自我个性化的产品，然后是一个会提出建议的助手，然后是一个代你行动的代理，然后是一个无需监督、追逐开放式目标的系统。当一个产品攀上这道阶梯，它的界面便溶解了——你不再操作它，而开始把事情委托给它——它的本质，也从「物件」转变为「行动者」。这既令人激动，又确实危险：一个自适应的产品，能比任何静态产品更好地服务于你的目标，也能以任何被动工具都无法企及的胜任力，去追逐一个被错误设定的目标。本世纪核心的设计难题，已不再是如何让产品好用，而是如何让那些「会做决定」的产品，与它们替之做决定的人类，保持一致。",
    },
  },
  {
    num: "09", id: "future",
    title: { en: "Future Human–Product Merging", zh: "未来：人与产品的融合" },
    sub: { en: "The interface keeps moving closer to the body, then inside it, then into the mind", zh: "界面不断向身体靠近，然后进入身体，再进入心智" },
    body: {
      en: "Trace the distance between a person and their most-used product and you find it collapsing across history. The tool sat in a workshop; the appliance moved into the home; the phone moved into the pocket and is checked a hundred times a day; the watch and the earbud moved onto the body; the implant and the neural interface propose to move inside it. At each step the product becomes harder to put down and harder to distinguish from the self. A pair of smart glasses that captions the world, a wearable that knows your heart before you do, a digital twin that runs simulations of your choices, a brain-computer interface that turns intention directly into action — these are not new gadgets but a change in kind, the product migrating from something you use to something you are. The promise is augmented cognition: memory you never lose, senses you were not born with, a mind extended by machines that think alongside it. The peril is the same fact seen from the other side: when a product becomes an organ, whoever controls the product gains a foothold inside the person. The question the next century forces is whether products become extensions of consciousness that amplify us, or prosthetics we cannot remove that quietly own us.",
      zh: "追踪一个人与他最常用的产品之间的距离，你会发现它贯穿历史地不断塌缩。工具坐在作坊里；电器搬进了家中；手机搬进了口袋，一天被查看上百次；手表与耳塞搬上了身体；植入物与神经接口，则提议搬进身体之内。每一步，产品都变得更难放下、更难与自我区分。一副为世界加上字幕的智能眼镜、一个比你更早知道你心跳的可穿戴、一个为你的选择运行模拟的数字孪生、一个把意图直接转化为行动的脑机接口——这些不是新的小玩意，而是一种性质上的改变，产品正从「你所使用之物」迁徙为「你所是之物」。它许诺的是增强的认知：永不遗失的记忆、并非与生俱来的感官、一颗被那些与之并肩思考的机器所延伸的心智。它的凶险，是同一桩事实的另一面：当一个产品成为一个器官，谁控制那个产品，谁就在那个人体内获得了一处立足点。下一个世纪所逼问的是：产品，究竟会成为放大我们的、意识的延伸，还是成为我们无法摘除、并悄悄占有我们的义肢。",
    },
  },
  {
    num: "10", id: "unified",
    title: { en: "The Unified Product Model", zh: "统一产品模型" },
    sub: { en: "One framework for the stone axe, the smartphone, and the autonomous agent", zh: "为石斧、智能手机与自主代理，提供同一个框架" },
    body: {
      en: "Strip away the materials — stone, bronze, steel, silicon — and every product across ten thousand years performs the same essential act: it takes a slice of reality that is hostile, costly or confusing to a human, and re-forms it into something easier to perceive, decide about, and act upon. A product is a transformation that lowers the cost of getting from intention to outcome. From this vantage the axe and the search engine are the same kind of object operating on different layers: both compress a hard problem into an easy gesture. The unified model proposes that a product's power can be read as the sum of how well it does eight things — how precisely it maps a real need, how much useful work it performs, how elegantly it meets the human, how deeply it integrates into behavior, how much technological leverage it commands, how far it scales, how much it compresses information and effort, and how much coordination it enables among people. Run that model across history and a single arc appears: products externalize ever more of what was once internal to us — our muscle, then our memory, then our perception, and now our reasoning — until civilization itself becomes a layered system of externalized intelligence, and the open question is whether that system amplifies the humans inside it or replaces them.",
      zh: "剥去材料——石、青铜、钢、硅——一万年里的每一个产品，都执行着同一桩本质的行为：它取走现实中对人类充满敌意、代价高昂或令人困惑的一片，把它重新塑造成某种更易感知、更易决断、更易行动之物。产品，是一种降低「从意图抵达结果」之成本的转化。从这个视角看，石斧与搜索引擎，是同一类物件在不同层上的运作：两者都把一个困难的问题，压缩为一个轻易的动作。这个统一模型提议：一个产品的力量，可被读作它把八件事做得多好之和——它多么精确地映射一个真实的需求、它执行了多少有用的功、它多么优雅地与人相遇、它多么深地整合进行为、它调遣了多大的技术杠杆、它扩展得多远、它把信息与努力压缩了多少，以及它在人与人之间促成了多少协调。让这个模型贯穿历史地运行，一道单一的弧线便浮现出来：产品，外化着越来越多曾经内在于我们之物——我们的肌肉，然后是记忆，然后是感知，如今则是推理——直到文明本身，成为一个由外化智能构成的分层系统，而那个悬而未决的问题是：那个系统，究竟是放大它内部的人类，还是取代他们。",
    },
  },
];

/* ============================================================
   SECTION 1 — externalized capability ladder + faculties
   ============================================================ */
export type Externalization = { faculty: Bi; product: Bi; gloss: Bi; accent: string };
export const EXTERNALIZATIONS: Externalization[] = [
  { faculty: { en: "Muscle", zh: "肌肉" }, product: { en: "Lever · wheel · engine", zh: "杠杆 · 轮子 · 引擎" }, gloss: { en: "force and motion poured into a machine", zh: "把力与运动，注入一台机器" }, accent: "#f5a623" },
  { faculty: { en: "Digestion", zh: "消化" }, product: { en: "Fire · cooking · the pot", zh: "火 · 烹饪 · 陶罐" }, gloss: { en: "pre-digesting food outside the body", zh: "在体外预先消化食物" }, accent: "#f5a623" },
  { faculty: { en: "Memory", zh: "记忆" }, product: { en: "Writing · print · database", zh: "文字 · 印刷 · 数据库" }, gloss: { en: "thought stored where it cannot be forgotten", zh: "把思想，储存在它无法被遗忘之处" }, accent: "#2fd4a8" },
  { faculty: { en: "Perception", zh: "感知" }, product: { en: "Lens · sensor · screen", zh: "透镜 · 传感器 · 屏幕" }, gloss: { en: "senses extended past their native range", zh: "把感官，延伸到其天生范围之外" }, accent: "#3d8bfd" },
  { faculty: { en: "Coordination", zh: "协调" }, product: { en: "Money · market · network", zh: "货币 · 市场 · 网络" }, gloss: { en: "many wills aligned without a meeting", zh: "无需开会，便对齐众多意志" }, accent: "#2fd4a8" },
  { faculty: { en: "Reasoning", zh: "推理" }, product: { en: "Computer · model · agent", zh: "计算机 · 模型 · 代理" }, gloss: { en: "cognition itself moved into the machine", zh: "把认知本身，移入机器" }, accent: "#9b6dff" },
];

export type CapabilityEra = { key: string; era: Bi; name: Bi; externalizes: Bi; accent: string };
export const CAPABILITY_ERAS: CapabilityEra[] = [
  { key: "stone", era: { en: "~3M BCE", zh: "约前300万" }, name: { en: "Stone tool", zh: "石器" }, externalizes: { en: "the cutting edge of a tooth and claw", zh: "牙与爪的切割锋" }, accent: "#f5a623" },
  { key: "fire", era: { en: "~1M BCE", zh: "约前100万" }, name: { en: "Fire & hearth", zh: "火与炉" }, externalizes: { en: "warmth, defense, and the gut's labor", zh: "温暖、防御，与肠胃的劳作" }, accent: "#f5a623" },
  { key: "clothing", era: { en: "~100k BCE", zh: "约前10万" }, name: { en: "Clothing", zh: "衣物" }, externalizes: { en: "fur and a climate the body lacks", zh: "皮毛，与身体所缺的气候" }, accent: "#ffbe52" },
  { key: "agri", era: { en: "~10k BCE", zh: "约前1万" }, name: { en: "Farming tools", zh: "农具" }, externalizes: { en: "the chance of a reliable harvest", zh: "一场可靠收成的机会" }, accent: "#2fd4a8" },
  { key: "wheel", era: { en: "~3500 BCE", zh: "约前3500" }, name: { en: "Wheel & cart", zh: "轮与车" }, externalizes: { en: "the limits of the leg and the back", zh: "腿与背的极限" }, accent: "#f5a623" },
  { key: "writing", era: { en: "~3200 BCE", zh: "约前3200" }, name: { en: "Writing", zh: "文字" }, externalizes: { en: "memory, accounts, and the law", zh: "记忆、账目，与律法" }, accent: "#2fd4a8" },
  { key: "coin", era: { en: "~600 BCE", zh: "约前600" }, name: { en: "Coinage", zh: "钱币" }, externalizes: { en: "trust and the value of a promise", zh: "信任，与一个承诺的价值" }, accent: "#2fd4a8" },
  { key: "press", era: { en: "1440", zh: "1440" }, name: { en: "Printing press", zh: "印刷机" }, externalizes: { en: "the copying of knowledge at scale", zh: "知识的、规模化的复制" }, accent: "#ffbe52" },
  { key: "engine", era: { en: "1776", zh: "1776" }, name: { en: "Steam engine", zh: "蒸汽机" }, externalizes: { en: "tireless power on demand", zh: "随取随用、不知疲倦的动力" }, accent: "#f5a623" },
  { key: "computer", era: { en: "1945", zh: "1945" }, name: { en: "Computer", zh: "计算机" }, externalizes: { en: "calculation, logic, and memory", zh: "计算、逻辑，与记忆" }, accent: "#3d8bfd" },
  { key: "net", era: { en: "1991", zh: "1991" }, name: { en: "The web", zh: "万维网" }, externalizes: { en: "connection to everyone, everywhere", zh: "与每个人、在每个地方的连接" }, accent: "#3d8bfd" },
  { key: "phone", era: { en: "2007", zh: "2007" }, name: { en: "Smartphone", zh: "智能手机" }, externalizes: { en: "the whole digital world, in a hand", zh: "整个数字世界，握于一手" }, accent: "#6fb2ff" },
  { key: "ai", era: { en: "2022", zh: "2022" }, name: { en: "AI assistant", zh: "AI 助手" }, externalizes: { en: "language, reasoning, and judgment", zh: "语言、推理，与判断" }, accent: "#9b6dff" },
];

/* ============================================================
   SECTION 2 — need tiers (need → product) + the value gap
   ============================================================ */
export type NeedTier = { key: string; level: Bi; need: Bi; lack: Bi; products: Bi; accent: string };
export const NEED_TIERS: NeedTier[] = [
  { key: "survival", level: { en: "Survival", zh: "生存" }, need: { en: "Food, water, shelter, safety", zh: "食物、水、居所、安全" }, lack: { en: "the body in danger of ending", zh: "身体面临终结之险" }, products: { en: "farms · housing · medicine · weapons · the lock", zh: "农业 · 住房 · 医药 · 武器 · 锁" }, accent: "#f5a623" },
  { key: "ease", level: { en: "Ease", zh: "省力" }, need: { en: "Less effort, less time, less pain", zh: "更少的努力、时间与痛苦" }, lack: { en: "the friction of getting things done", zh: "把事做成所要克服的摩擦" }, products: { en: "the engine · appliance · car · delivery · the app", zh: "引擎 · 家电 · 汽车 · 配送 · 应用" }, accent: "#ffbe52" },
  { key: "belong", level: { en: "Belonging", zh: "归属" }, need: { en: "Connection, love, being seen", zh: "连接、被爱、被看见" }, lack: { en: "the ache of separation", zh: "分离的隐痛" }, products: { en: "the letter · phone · social network · the feed", zh: "书信 · 电话 · 社交网络 · 信息流" }, accent: "#2fd4a8" },
  { key: "status", level: { en: "Status", zh: "地位" }, need: { en: "Respect, rank, distinction", zh: "尊重、位阶、区隔" }, lack: { en: "the fear of being no one", zh: "成为无名之辈的恐惧" }, products: { en: "luxury · brands · the badge · the blue check", zh: "奢侈品 · 品牌 · 徽章 · 蓝标认证" }, accent: "#9b6dff" },
  { key: "know", level: { en: "Curiosity", zh: "求知" }, need: { en: "To understand and explore", zh: "去理解、去探索" }, lack: { en: "a question with no outlet", zh: "一个无处宣泄的疑问" }, products: { en: "the book · library · search · the model", zh: "书 · 图书馆 · 搜索 · 模型" }, accent: "#3d8bfd" },
  { key: "meaning", level: { en: "Meaning", zh: "意义" }, need: { en: "Purpose, mastery, self-creation", zh: "目的、精通、自我创造" }, lack: { en: "a life that feels unauthored", zh: "一段感觉无人书写的人生" }, products: { en: "the instrument · the studio · the game · creation tools", zh: "乐器 · 工作室 · 游戏 · 创作工具" }, accent: "#6fb2ff" },
];

export type ValueTerm = { sym: string; name: Bi; gloss: Bi; sign: "+" | "−"; accent: string };
export const VALUE_TERMS: ValueTerm[] = [
  { sym: "B", name: { en: "Perceived benefit", zh: "感知收益" }, gloss: { en: "how much the gap seems to close", zh: "缝隙看起来被弥合了多少" }, sign: "+", accent: "#2fd4a8" },
  { sym: "P", name: { en: "Price", zh: "价格" }, gloss: { en: "what must be paid to acquire it", zh: "为获得它，必须付出什么" }, sign: "−", accent: "#f5a623" },
  { sym: "F", name: { en: "Friction", zh: "摩擦" }, gloss: { en: "the effort, time and confusion of using it", zh: "使用它的努力、时间与困惑" }, sign: "−", accent: "#9b6dff" },
];

/* ============================================================
   SECTION 3 — design principles + design disciplines
   ============================================================ */
export type DesignPrinciple = { key: string; name: Bi; bad: Bi; good: Bi; accent: string };
export const DESIGN_PRINCIPLES: DesignPrinciple[] = [
  { key: "afford", name: { en: "Affordance", zh: "可供性" }, bad: { en: "a flat plate you instinctively pull", zh: "一块你本能去拉的平板" }, good: { en: "a handle shaped to be pulled, a bar to be pushed", zh: "形状就该被拉的把手，就该被推的横杆" }, accent: "#3d8bfd" },
  { key: "feedback", name: { en: "Feedback", zh: "反馈" }, bad: { en: "a button that gives no sign it worked", zh: "一个按下后毫无回应的按钮" }, good: { en: "a click, a glow, a confirmation you were heard", zh: "一声咔哒、一抹微光、一个「你被听见」的确认" }, accent: "#2fd4a8" },
  { key: "mapping", name: { en: "Mapping", zh: "映射" }, bad: { en: "four knobs in a row for four scattered burners", zh: "一排四个旋钮，对应四个散布的灶眼" }, good: { en: "controls laid out like the things they control", zh: "控件的排布，如同它们所控之物" }, accent: "#9b6dff" },
  { key: "constraint", name: { en: "Constraints", zh: "约束" }, bad: { en: "a plug that fits the socket four wrong ways", zh: "一个能以四种错法插入插座的插头" }, good: { en: "a shape that can only go in the right way", zh: "一个只能以正确方式插入的形状" }, accent: "#f5a623" },
  { key: "default", name: { en: "Defaults", zh: "默认值" }, bad: { en: "a blank form demanding every choice", zh: "一张要求你做出每一个选择的空白表单" }, good: { en: "the sensible choice already made for you", zh: "那个合理的选择，已替你做好" }, accent: "#2fd4a8" },
  { key: "disclosure", name: { en: "Progressive disclosure", zh: "渐进式呈现" }, bad: { en: "every option shouting at once", zh: "每一个选项同时在喊叫" }, good: { en: "the basics first, depth when you ask for it", zh: "先给基础，待你索要时才给纵深" }, accent: "#3d8bfd" },
];

export type DesignDiscipline = { name: Bi; focus: Bi; accent: string };
export const DESIGN_DISCIPLINES: DesignDiscipline[] = [
  { name: { en: "Industrial design", zh: "工业设计" }, focus: { en: "the object in the hand — form, material, ergonomics", zh: "手中之物——形态、材料、人因工学" }, accent: "#f5a623" },
  { name: { en: "UX design", zh: "用户体验设计" }, focus: { en: "the path through a task — flow, friction, clarity", zh: "穿越一项任务的路径——流程、摩擦、清晰" }, accent: "#3d8bfd" },
  { name: { en: "Architecture", zh: "建筑" }, focus: { en: "the space around the body — movement, light, scale", zh: "身体周遭的空间——动线、光、尺度" }, accent: "#2fd4a8" },
  { name: { en: "Interface systems", zh: "界面系统" }, focus: { en: "the layer between mind and machine — signals, models", zh: "心智与机器之间的层——信号、心智模型" }, accent: "#6fb2ff" },
  { name: { en: "Behavioral design", zh: "行为设计" }, focus: { en: "the shaping of action — habits, nudges, incentives", zh: "对行动的塑造——习惯、助推、激励" }, accent: "#9b6dff" },
];

/* ============================================================
   SECTION 4 — production eras + supply chain
   ============================================================ */
export type ProductionEra = { key: string; name: Bi; era: Bi; cost: number; volume: number; gloss: Bi; accent: string };
export const PRODUCTION_ERAS: ProductionEra[] = [
  { key: "craft", name: { en: "Craft", zh: "手工" }, era: { en: "to ~1700", zh: "至约1700" }, cost: 95, volume: 4, gloss: { en: "one master, one object, every piece unique and dear", zh: "一位大师、一件物，每一件都独一无二且昂贵" }, accent: "#f5a623" },
  { key: "manufactory", name: { en: "Manufactory", zh: "工场" }, era: { en: "~1700", zh: "约1700" }, cost: 78, volume: 14, gloss: { en: "many hands under one roof, divided by task", zh: "一个屋檐下的众手，按任务分工" }, accent: "#ffbe52" },
  { key: "factory", name: { en: "Steam factory", zh: "蒸汽工厂" }, era: { en: "~1800", zh: "约1800" }, cost: 55, volume: 38, gloss: { en: "machines tireless, powered by coal and water", zh: "不知疲倦的机器，由煤与水驱动" }, accent: "#f5a623" },
  { key: "line", name: { en: "Assembly line", zh: "流水线" }, era: { en: "1913", zh: "1913" }, cost: 30, volume: 66, gloss: { en: "the product moves, the worker stands, cost collapses", zh: "产品移动，工人静立，成本塌缩" }, accent: "#2fd4a8" },
  { key: "lean", name: { en: "Lean production", zh: "精益生产" }, era: { en: "~1960", zh: "约1960" }, cost: 24, volume: 80, gloss: { en: "waste hunted out, quality built in, just in time", zh: "猎除浪费，将质量内建，准时制" }, accent: "#3d8bfd" },
  { key: "robot", name: { en: "Robotic automation", zh: "机器人自动化" }, era: { en: "~1990", zh: "约1990" }, cost: 16, volume: 90, gloss: { en: "the human leaves one station after another", zh: "人，离开一个又一个工位" }, accent: "#6fb2ff" },
  { key: "ai", name: { en: "AI-driven / lights-out", zh: "AI 驱动 / 熄灯工厂" }, era: { en: "now →", zh: "当下 →" }, cost: 9, volume: 98, gloss: { en: "the system designs and runs itself, in the dark", zh: "系统自行设计、自行运行，在黑暗中" }, accent: "#9b6dff" },
];

export type SupplyStage = { name: Bi; gloss: Bi; accent: string };
export const SUPPLY_STAGES: SupplyStage[] = [
  { name: { en: "Raw material", zh: "原材料" }, gloss: { en: "ore, oil, sand, lithium — the planet's body", zh: "矿石、石油、沙、锂——行星的身体" }, accent: "#f5a623" },
  { name: { en: "Components", zh: "零部件" }, gloss: { en: "chips, screens, cells, made in many lands", zh: "芯片、屏幕、电芯，产于多国" }, accent: "#ffbe52" },
  { name: { en: "Assembly", zh: "组装" }, gloss: { en: "thousands of parts joined into one object", zh: "数千个零件，被接合成一个物件" }, accent: "#2fd4a8" },
  { name: { en: "Logistics", zh: "物流" }, gloss: { en: "containers, ports, the choreography of ships", zh: "集装箱、港口，船舶的编舞" }, accent: "#3d8bfd" },
  { name: { en: "Distribution", zh: "分销" }, gloss: { en: "warehouse, shelf, doorstep, the last mile", zh: "仓库、货架、门口，最后一公里" }, accent: "#6fb2ff" },
  { name: { en: "Use", zh: "使用" }, gloss: { en: "the brief life in a human hand", zh: "在人手中那短暂的一生" }, accent: "#9b6dff" },
  { name: { en: "Return", zh: "回收" }, gloss: { en: "landfill or loop — the cost we hide", zh: "填埋，或循环——我们藏起的代价" }, accent: "#5fe3c0" },
];

/* ============================================================
   SECTION 5 — software stack layers
   ============================================================ */
export type SoftLayer = { key: string; name: Bi; examples: Bi; gloss: Bi; accent: string };
export const SOFT_LAYERS: SoftLayer[] = [
  { key: "silicon", name: { en: "Silicon", zh: "硅" }, examples: { en: "CPU · GPU · memory", zh: "CPU · GPU · 内存" }, gloss: { en: "physics persuaded to compute", zh: "被说服去计算的物理" }, accent: "#f5a623" },
  { key: "os", name: { en: "Operating system", zh: "操作系统" }, examples: { en: "Unix · Windows · iOS · Android", zh: "Unix · Windows · iOS · Android" }, gloss: { en: "the ground your digital life stands on", zh: "你数字生活赖以站立的地面" }, accent: "#ffbe52" },
  { key: "cloud", name: { en: "Network & cloud", zh: "网络与云" }, examples: { en: "TCP/IP · AWS · CDNs", zh: "TCP/IP · AWS · CDN" }, gloss: { en: "computing as a utility on tap", zh: "计算，化为随取随用的公共事业" }, accent: "#3d8bfd" },
  { key: "platform", name: { en: "Platforms", zh: "平台" }, examples: { en: "App Store · search · marketplaces", zh: "应用商店 · 搜索 · 交易市场" }, gloss: { en: "the ground others build their products on", zh: "他人在其上构建产品的地面" }, accent: "#6fb2ff" },
  { key: "apps", name: { en: "Applications", zh: "应用" }, examples: { en: "the millions of apps and sites", zh: "数以百万计的应用与网站" }, gloss: { en: "a tool for every task, copied for free", zh: "为每件事备一件工具，免费复制" }, accent: "#2fd4a8" },
  { key: "social", name: { en: "Social environments", zh: "社交环境" }, examples: { en: "feeds · chats · creator economy", zh: "信息流 · 聊天 · 创作者经济" }, gloss: { en: "synthetic towns where we now live", zh: "我们如今栖居的合成市镇" }, accent: "#9b6dff" },
  { key: "agents", name: { en: "Agents", zh: "代理" }, examples: { en: "assistants that perceive and act", zh: "能感知并行动的助手" }, gloss: { en: "software that does, not just shows", zh: "会「做」、而不只是「显示」的软件" }, accent: "#d6c4ff" },
];

/* ============================================================
   SECTION 6 — engagement loop + persuasive patterns
   ============================================================ */
export type LoopStage = { key: string; name: Bi; gloss: Bi; accent: string };
export const LOOP_STAGES: LoopStage[] = [
  { key: "trigger", name: { en: "Trigger", zh: "触发" }, gloss: { en: "a buzz, a badge, a boredom — the cue to open", zh: "一声震动、一个红点、一阵无聊——打开它的提示" }, accent: "#f5a623" },
  { key: "action", name: { en: "Action", zh: "行动" }, gloss: { en: "the simplest possible tap, swipe, or scroll", zh: "尽可能最简单的一点、一划、一滚" }, accent: "#3d8bfd" },
  { key: "reward", name: { en: "Variable reward", zh: "可变奖励" }, gloss: { en: "sometimes nothing, sometimes gold — the slot machine", zh: "有时什么也没有，有时是金子——老虎机" }, accent: "#9b6dff" },
  { key: "invest", name: { en: "Investment", zh: "投入" }, gloss: { en: "a like, a post, a streak — you load the next trigger", zh: "一个赞、一条帖、一段连击——你为下一次触发上膛" }, accent: "#2fd4a8" },
];

export type PersuasivePattern = { name: Bi; effect: Bi; accent: string };
export const PERSUASIVE_PATTERNS: PersuasivePattern[] = [
  { name: { en: "Infinite scroll", zh: "无限滚动" }, effect: { en: "removes every natural place to stop", zh: "抹去每一个自然的停止之处" }, accent: "#3d8bfd" },
  { name: { en: "Pull-to-refresh", zh: "下拉刷新" }, effect: { en: "a lever on a slot machine of news", zh: "新闻老虎机上的一根拉杆" }, accent: "#9b6dff" },
  { name: { en: "Streaks", zh: "连续打卡" }, effect: { en: "punishes a single day's absence", zh: "惩罚哪怕一天的缺席" }, accent: "#f5a623" },
  { name: { en: "Recommendation engine", zh: "推荐引擎" }, effect: { en: "learns your weaknesses faster than you do", zh: "比你更快地学会你的弱点" }, accent: "#2fd4a8" },
  { name: { en: "Social validation", zh: "社交认可" }, effect: { en: "rents your self-worth back to you", zh: "把你的自我价值，租回给你" }, accent: "#6fb2ff" },
  { name: { en: "Manufactured urgency", zh: "制造的紧迫" }, effect: { en: "a countdown where none was needed", zh: "一个本不需要的倒计时" }, accent: "#d6c4ff" },
];

/* ============================================================
   SECTION 7 — market / economic product systems
   ============================================================ */
export type EconAxis = { key: string; name: Bi };
export const ECON_AXES: EconAxis[] = [
  { key: "innovation", name: { en: "Innovation speed", zh: "创新速度" } },
  { key: "concentration", name: { en: "Ownership concentration", zh: "所有权集中" } },
  { key: "lockin", name: { en: "Lock-in / network effects", zh: "锁定 / 网络效应" } },
  { key: "agency", name: { en: "User agency", zh: "用户能动性" } },
  { key: "externality", name: { en: "Hidden externalities", zh: "隐藏的外部性" } },
];

export type MarketModel = { key: string; name: Bi; era: Bi; gloss: Bi; scores: Record<string, number>; accent: string };
export const MARKET_MODELS: MarketModel[] = [
  {
    key: "industrial", name: { en: "Industrial capitalism", zh: "工业资本主义" }, era: { en: "1800–1980", zh: "1800–1980" },
    gloss: { en: "compete on factories, brands and distribution; the firm owns the means and sells the object.", zh: "在工厂、品牌与分销上竞争；公司拥有生产资料，售出物件。" },
    scores: { innovation: 55, concentration: 65, lockin: 40, agency: 55, externality: 80 }, accent: "#f5a623",
  },
  {
    key: "platform", name: { en: "Platform capitalism", zh: "平台资本主义" }, era: { en: "1995–now", zh: "1995–至今" },
    gloss: { en: "own the marketplace, take a cut of every transaction; network effects compound to monopoly.", zh: "拥有那个市场，从每笔交易中抽成；网络效应复利为垄断。" },
    scores: { innovation: 80, concentration: 88, lockin: 92, agency: 35, externality: 70 }, accent: "#3d8bfd",
  },
  {
    key: "ai", name: { en: "AI economy", zh: "AI 经济" }, era: { en: "now →", zh: "当下 →" },
    gloss: { en: "compete on models and autonomous agents; value flows to whoever owns the intelligence.", zh: "在模型与自主代理上竞争；价值流向拥有那份智能者。" },
    scores: { innovation: 95, concentration: 90, lockin: 78, agency: 30, externality: 65 }, accent: "#9b6dff",
  },
  {
    key: "decentralized", name: { en: "Decentralized / protocol", zh: "去中心化 / 协议" }, era: { en: "emerging", zh: "正浮现" },
    gloss: { en: "products no single owner controls; rules in open code, value shared by the network.", zh: "不受任何单一所有者控制的产品；规则写在开放代码里，价值由网络共享。" },
    scores: { innovation: 60, concentration: 25, lockin: 30, agency: 85, externality: 45 }, accent: "#2fd4a8",
  },
];

/* ============================================================
   SECTION 8 — product autonomy ladder (AI-native)
   ============================================================ */
export type AutonomyLevel = { key: string; level: string; name: Bi; gloss: Bi; example: Bi; accent: string };
export const AUTONOMY_LEVELS: AutonomyLevel[] = [
  { key: "static", level: "L0", name: { en: "Static tool", zh: "静态工具" }, gloss: { en: "does exactly one fixed thing, forever the same", zh: "只做一件固定的事，永远相同" }, example: { en: "a hammer · a calculator", zh: "锤子 · 计算器" }, accent: "#f5a623" },
  { key: "reactive", level: "L1", name: { en: "Reactive", zh: "反应式" }, gloss: { en: "responds to input with pre-written rules", zh: "以预先写好的规则回应输入" }, example: { en: "a thermostat · a form", zh: "恒温器 · 表单" }, accent: "#ffbe52" },
  { key: "adaptive", level: "L2", name: { en: "Adaptive", zh: "自适应" }, gloss: { en: "learns you and personalizes itself", zh: "学习你，并自我个性化" }, example: { en: "a recommendation feed", zh: "推荐信息流" }, accent: "#2fd4a8" },
  { key: "assistant", level: "L3", name: { en: "Assistant", zh: "助手" }, gloss: { en: "understands intent and suggests actions", zh: "理解意图，并建议行动" }, example: { en: "a chat copilot", zh: "对话副驾" }, accent: "#3d8bfd" },
  { key: "agent", level: "L4", name: { en: "Agent", zh: "代理" }, gloss: { en: "takes multi-step actions on your behalf", zh: "代你执行多步行动" }, example: { en: "an agent that books, buys, codes", zh: "会预订、购买、编程的代理" }, accent: "#9b6dff" },
  { key: "autonomous", level: "L5", name: { en: "Autonomous", zh: "自主" }, gloss: { en: "pursues open-ended goals without supervision", zh: "无需监督地追逐开放式目标" }, example: { en: "a self-directed system", zh: "一个自我导向的系统" }, accent: "#d6c4ff" },
];

/* ============================================================
   SECTION 9 — human–product merging stages + futures grid
   ============================================================ */
export type MergeStage = { key: string; name: Bi; distance: Bi; gloss: Bi; accent: string };
export const MERGE_STAGES: MergeStage[] = [
  { key: "tool", name: { en: "Held", zh: "持握" }, distance: { en: "in the hand", zh: "在手中" }, gloss: { en: "picked up and put down; the tool in a workshop", zh: "可拿起、可放下；作坊里的工具" }, accent: "#f5a623" },
  { key: "pocket", name: { en: "Carried", zh: "携带" }, distance: { en: "in the pocket", zh: "在口袋里" }, gloss: { en: "always with you, checked a hundred times a day", zh: "总在身边，一天被查看上百次" }, accent: "#ffbe52" },
  { key: "worn", name: { en: "Worn", zh: "穿戴" }, distance: { en: "on the body", zh: "在身上" }, gloss: { en: "a watch, an earbud, glasses that caption the world", zh: "手表、耳塞、为世界加字幕的眼镜" }, accent: "#2fd4a8" },
  { key: "ambient", name: { en: "Ambient", zh: "环境" }, distance: { en: "around the body", zh: "在身体周遭" }, gloss: { en: "the room itself listens, senses, anticipates", zh: "房间本身在聆听、感知、预判" }, accent: "#3d8bfd" },
  { key: "embedded", name: { en: "Embedded", zh: "植入" }, distance: { en: "inside the body", zh: "在身体之内" }, gloss: { en: "implants, a heart watched from within", zh: "植入物，从内部被守护的心脏" }, accent: "#9b6dff" },
  { key: "neural", name: { en: "Neural", zh: "神经" }, distance: { en: "inside the mind", zh: "在心智之内" }, gloss: { en: "intention becomes action with no gesture between", zh: "意图直接化为行动，其间再无动作" }, accent: "#d6c4ff" },
];

export type Future = { name: Bi; horizon: Bi; desc: Bi; accent: string };
export const FUTURES: Future[] = [
  { name: { en: "Adaptive interfaces", zh: "自适应界面" }, horizon: { en: "near", zh: "近期" }, desc: { en: "Products that redraw themselves for each user in real time — no two people see the same app.", zh: "为每个用户实时重绘自身的产品——没有两个人看到同一个应用。" }, accent: "#3d8bfd" },
  { name: { en: "Personal agents", zh: "个人代理" }, horizon: { en: "near", zh: "近期" }, desc: { en: "A delegate that books, buys, negotiates and filters the world on your behalf, all day.", zh: "一个代你预订、购买、谈判并过滤世界的代表，全天候。" }, accent: "#9b6dff" },
  { name: { en: "Ambient computing", zh: "环境计算" }, horizon: { en: "mid", zh: "中期" }, desc: { en: "The screen dissolves into the room; the environment itself becomes the interface.", zh: "屏幕溶解进房间；环境本身成为界面。" }, accent: "#2fd4a8" },
  { name: { en: "Digital twins", zh: "数字孪生" }, horizon: { en: "mid", zh: "中期" }, desc: { en: "A running simulation of you, your body or your city, used to test choices before you make them.", zh: "一个关于你、你身体或你城市的、运行中的模拟，用于在你做出选择前先行检验。" }, accent: "#6fb2ff" },
  { name: { en: "Augmented cognition", zh: "增强认知" }, horizon: { en: "far", zh: "远期" }, desc: { en: "Memory you never lose and senses you were not born with, worn or implanted.", zh: "永不遗失的记忆，与并非与生俱来的感官，被穿戴或植入。" }, accent: "#f5a623" },
  { name: { en: "Neural interfaces", zh: "神经接口" }, horizon: { en: "far", zh: "远期" }, desc: { en: "Intention to action with nothing in between — the product becomes an organ of the mind.", zh: "从意图到行动，其间空无一物——产品成为心智的一个器官。" }, accent: "#d6c4ff" },
];

/* ============================================================
   SECTION 10 — the unified product-power model (8 terms)
   ============================================================ */
export type Capacity = { sym: string; name: Bi; gloss: Bi; craft: number; industrial: number; ai: number };
export const CAPACITIES: Capacity[] = [
  { sym: "N", name: { en: "Need mapping", zh: "需求映射" }, gloss: { en: "how precisely it targets a real human need", zh: "它多么精确地瞄准一个真实的人类需求" }, craft: 60, industrial: 55, ai: 92 },
  { sym: "U", name: { en: "Functional utility", zh: "功能效用" }, gloss: { en: "how much useful work it actually performs", zh: "它实际执行了多少有用的功" }, craft: 50, industrial: 75, ai: 90 },
  { sym: "D", name: { en: "Design elegance", zh: "设计优雅" }, gloss: { en: "how effortlessly a human can use it", zh: "一个人能多么不费力地使用它" }, craft: 70, industrial: 50, ai: 88 },
  { sym: "B", name: { en: "Behavioral integration", zh: "行为整合" }, gloss: { en: "how deeply it weaves into daily habit", zh: "它多么深地编织进日常习惯" }, craft: 30, industrial: 55, ai: 95 },
  { sym: "L", name: { en: "Technological leverage", zh: "技术杠杆" }, gloss: { en: "how much each unit of effort is multiplied", zh: "每一单位努力被放大了多少" }, craft: 25, industrial: 70, ai: 96 },
  { sym: "S", name: { en: "Scalability", zh: "可扩展性" }, gloss: { en: "how cheaply it reaches the next million users", zh: "它多么廉价地触及下一百万用户" }, craft: 10, industrial: 65, ai: 99 },
  { sym: "K", name: { en: "Information compression", zh: "信息压缩" }, gloss: { en: "how much complexity it hides behind a simple act", zh: "它在一个简单动作之后藏起了多少复杂" }, craft: 35, industrial: 45, ai: 94 },
  { sym: "C", name: { en: "Coordination efficiency", zh: "协调效率" }, gloss: { en: "how many people it lets act as one", zh: "它让多少人得以作为一个整体行动" }, craft: 20, industrial: 60, ai: 90 },
];

/* ============================================================
   RECURSIVE ENGINE — the same product-move at every scale
   ============================================================ */
export type RecursionLayer = { k: string; name: Bi; scale: Bi; move: Bi; color: string };
export const RECURSION_LAYERS: RecursionLayer[] = [
  { k: "bio", name: { en: "Biological tool", zh: "生物工具" }, scale: { en: "one animal", zh: "一只动物" }, move: { en: "a stripped twig solves a problem once; the cleverness dies with the gesture.", zh: "一根剥好的树枝解决一次问题；机巧随动作消逝。" }, color: "#f5a623" },
  { k: "hand", name: { en: "Hand tool", zh: "手工工具" }, scale: { en: "a band", zh: "一个部落" }, move: { en: "a knapped blade makes the solution an object — copyable, teachable, kept.", zh: "一块打磨的刃，把解法变成一个物件——可复制、可传授、可保存。" }, color: "#ffbe52" },
  { k: "craft", name: { en: "Standardized craft", zh: "标准化工艺" }, scale: { en: "a town", zh: "一座市镇" }, move: { en: "a repeatable method and a maker's trade turn the object into a reliable kind.", zh: "一套可重复的方法与一门匠人手艺，把物件变成一种可靠的「类」。" }, color: "#2fd4a8" },
  { k: "industrial", name: { en: "Industrial product", zh: "工业产品" }, scale: { en: "a nation", zh: "一个国家" }, move: { en: "a system, not a hand, makes it — identical, cheap, by the million.", zh: "造它的是一个系统、而非一双手——同一、廉价、以百万计。" }, color: "#f5a623" },
  { k: "brand", name: { en: "Consumer brand", zh: "消费品牌" }, scale: { en: "a market", zh: "一个市场" }, move: { en: "the object now carries identity and is marketed straight to desire.", zh: "物件如今承载身份，并被直接营销给欲望。" }, color: "#9b6dff" },
  { k: "software", name: { en: "Software product", zh: "软件产品" }, scale: { en: "the internet", zh: "互联网" }, move: { en: "copied at zero cost, updated everywhere overnight; a tool of pure decision.", zh: "零成本复制，一夜之间随处更新；一件由纯粹决定构成的工具。" }, color: "#3d8bfd" },
  { k: "platform", name: { en: "Platform", zh: "平台" }, scale: { en: "an ecosystem", zh: "一个生态" }, move: { en: "the product becomes the ground others build their products upon.", zh: "产品成为他人在其上构建产品的地面。" }, color: "#6fb2ff" },
  { k: "behavioral", name: { en: "Behavioral architecture", zh: "行为架构" }, scale: { en: "a population", zh: "一群人口" }, move: { en: "it optimizes the user as much as it serves them; attention is the harvest.", zh: "它对用户的优化，不亚于对用户的服务；注意力，便是收成。" }, color: "#9b6dff" },
  { k: "ai-native", name: { en: "AI-native interface", zh: "AI 原生界面" }, scale: { en: "a whole digital life", zh: "一整段数字人生" }, move: { en: "it reshapes itself to each person in real time; the interface dissolves.", zh: "它实时地为每个人重塑自身；界面消融。" }, color: "#b794ff" },
  { k: "agent", name: { en: "Autonomous agent", zh: "自主代理" }, scale: { en: "a delegated domain", zh: "一个被委托的领域" }, move: { en: "it pursues goals with you out of the loop; the product becomes an actor.", zh: "它在你离开回路时追逐目标；产品成为一个行动者。" }, color: "#d6c4ff" },
  { k: "civilization", name: { en: "Civilization-scale infrastructure", zh: "文明尺度基础设施" }, scale: { en: "a civilization", zh: "一个文明" }, move: { en: "agents, sensors and interfaces fuse into one adaptive system mediating how a species perceives and acts.", zh: "代理、传感器与界面，熔合为一个调节着一个物种如何感知、如何行动的自适应系统。" }, color: "#a8d3ff" },
];

/* ============================================================
   SECTION 10 — open questions
   ============================================================ */
export type BigQ = { q: Bi; lens: { en: string } };
export const BIG_QUESTIONS: BigQ[] = [
  { q: { en: "Does a product solve a need, or quietly manufacture it first?", zh: "产品是解决一个需求，还是先悄悄制造它？" }, lens: { en: "Demand creation · the ethics of the manufactured need" } },
  { q: { en: "Why do elegant products feel 'natural' to a mind that evolved without them?", zh: "为何优雅的产品，对一个并非与它们一同演化的心智，会感觉「自然」？" }, lens: { en: "Cognitive fit · affordances · the grammar of intuition" } },
  { q: { en: "When the product is free, and you are the product, who is being designed?", zh: "当产品免费、而你才是产品，被设计的究竟是谁？" }, lens: { en: "Attention economy · the inversion of who serves whom" } },
  { q: { en: "Can a product that decides for you stay aligned with what you actually want?", zh: "一个替你做决定的产品，能否与你真正想要的东西保持一致？" }, lens: { en: "Autonomy · alignment · the agent that acts on your behalf" } },
  { q: { en: "When a product becomes an organ, who owns the foothold inside the person?", zh: "当一个产品成为一个器官，谁拥有那处在人体内的立足点？" }, lens: { en: "Neural interfaces · the politics of the merged self" } },
  { q: { en: "Is civilization itself one enormous, self-revising product system?", zh: "文明本身，是否就是一个庞大、不断自我修订的产品系统？" }, lens: { en: "Capitalism as a search algorithm over possible products" } },
];

/* ============================================================
   AI LAYER — the Product Analyst: six lenses on the deep questions
   ============================================================ */
export type AnalystLens = { key: string; role: Bi; blurb: Bi; accent: string };
export const ANALYST_LENSES: AnalystLens[] = [
  { key: "strategist", role: { en: "Product strategist", zh: "产品策略家" }, blurb: { en: "need, value, the job to be done", zh: "需求、价值、待完成的工作" }, accent: "#3d8bfd" },
  { key: "ux", role: { en: "UX architect", zh: "体验架构师" }, blurb: { en: "interface, friction, the felt path", zh: "界面、摩擦、被感受的路径" }, accent: "#6fb2ff" },
  { key: "designer", role: { en: "Systems designer", zh: "系统设计师" }, blurb: { en: "feedback, networks, emergence, scale", zh: "反馈、网络、涌现、尺度" }, accent: "#2fd4a8" },
  { key: "behavioral", role: { en: "Behavioral analyst", zh: "行为分析者" }, blurb: { en: "habit, reward, attention, the loop", zh: "习惯、奖励、注意力、回路" }, accent: "#9b6dff" },
  { key: "industrial", role: { en: "Industrial theorist", zh: "工业理论家" }, blurb: { en: "production, cost, supply, scale", zh: "生产、成本、供应、规模" }, accent: "#f5a623" },
  { key: "civilization", role: { en: "Civilization technologist", zh: "文明技术学者" }, blurb: { en: "the long arc, power, externalization", zh: "长程弧线、权力、外化" }, accent: "#ffd98c" },
];

export type AnalystTopic = { key: string; q: Bi; views: { lens: string; text: Bi }[] };
export const ANALYST_TOPICS: AnalystTopic[] = [
  {
    key: "what-is-product",
    q: { en: "What is a product, really?", zh: "产品，究竟是什么？" },
    views: [
      { lens: "strategist", text: { en: "A product is a packaged solution to a recurring problem, offered at a price someone will pay. Strip the branding and it is a promise: give me this, and the gap between where you are and where you want to be will close. Everything else — features, design, marketing — is in service of making that promise credible and the exchange worth it.", zh: "产品，是对一个反复出现之问题的、被打包的解法，以某人愿付的价格提供。剥去品牌，它是一个承诺：把这个给我，那么你「所在之处」与「所欲抵达之处」之间的缝隙，便会弥合。其余的一切——功能、设计、营销——都服务于让那个承诺可信、让那场交换值得。" } },
      { lens: "designer", text: { en: "A product is a transformation that lowers the cost of getting from intention to outcome. It absorbs complexity so the user doesn't have to — a search box hides a planet of indexes; a light switch hides a grid. The better the product, the more it hides and the simpler the gesture it asks of you.", zh: "产品，是一种降低「从意图抵达结果」之成本的转化。它吸收复杂，好让用户无需承担——一个搜索框，藏起一整颗行星的索引；一个电灯开关，藏起一张电网。产品越好，它藏起的越多，向你索取的动作就越简单。" } },
      { lens: "civilization", text: { en: "A product is crystallized intention — a problem solved once and frozen into a transferable form so the next person needn't solve it again. Civilization is the accumulated stockpile of these frozen solutions. Every tool you touch is inherited capability you did not have to earn.", zh: "产品，是被结晶的意图——一个被解决过一次的问题，被冻结为一种可转移的形态，于是下一个人无需再解一遍。文明，是这些被冻结之解法的累积储备。你触碰的每一件工具，都是你无需亲自挣得的、被继承的能力。" } },
    ],
  },
  {
    key: "elegant-natural",
    q: { en: "Why do elegant products feel natural?", zh: "为何优雅的产品，会感觉自然？" },
    views: [
      { lens: "ux", text: { en: "Because they match the user, not the world. A great product is shaped to the contours of human perception, attention and memory — it speaks in affordances and feedback, the grammar the body already knows. When the interface fits those intuitions exactly, the seam between person and tool disappears, and using it feels like an innate ability.", zh: "因为它们契合的是用户，而非世界。一个卓越的产品，被塑造得贴合人类感知、注意与记忆的轮廓——它以可供性与反馈说话，那是身体早已懂得的语法。当界面精确地契合那些直觉，人与工具之间的接缝便消失了，使用它，感觉像一种与生俱来的能力。" } },
      { lens: "behavioral", text: { en: "'Natural' means low cognitive load. Each moment of confusion, each decision, each thing to remember is a tax the brain resents. Elegant products pay that tax for you — sensible defaults, one obvious next step — so the path feels effortless. We read effortlessness as beauty.", zh: "「自然」意味着低认知负荷。每一刻的困惑、每一个决定、每一件需要记住的事，都是大脑所厌恶的一笔税。优雅的产品替你缴了那笔税——合理的默认值、一个显而易见的下一步——于是路径感觉毫不费力。我们把「毫不费力」读作美。" } },
      { lens: "designer", text: { en: "Elegance is compression. An elegant product expresses the most function through the fewest moving parts, so there is less to learn, less to break, less to misunderstand. The feeling of naturalness is the feeling of a high ratio of capability to complexity.", zh: "优雅，是压缩。一个优雅的产品，以最少的活动部件表达最多的功能，于是要学的更少、会坏的更少、可误解的更少。那种「自然」之感，正是「能力对复杂之比」极高时的感觉。" } },
    ],
  },
  {
    key: "attention-good",
    q: { en: "Are engagement-optimized products good for us?", zh: "被「参与度」优化的产品，对我们有益吗？" },
    views: [
      { lens: "behavioral", text: { en: "It depends on whether the product's goal and yours point the same way. A fitness app and a slot-machine feed use identical mechanics — triggers, variable rewards, streaks. The mechanics are neutral; the alignment is not. When a product profits from your time rather than your outcome, the design quietly optimizes against you.", zh: "这取决于产品的目标与你的目标是否指向同一个方向。一个健身应用与一个老虎机式的信息流，使用着完全相同的机制——触发、可变奖励、连续打卡。机制是中性的；对齐与否，则不是。当一个产品从你的「时间」、而非你的「结果」中获利，设计便会悄然地、与你为敌地优化。" } },
      { lens: "ux", text: { en: "The honest test is whether the product helps you finish and leave, or is built to prevent you from leaving. A tool respects an endpoint; a behavioral trap removes every stopping cue. Good design can use the same psychology to build a helpful habit — but it must be pointed at the user's stated goal, not the operator's revenue.", zh: "诚实的检验是：产品是帮你完成然后离开，还是被造来阻止你离开。工具尊重一个终点；行为陷阱抹去每一个停止信号。好的设计，能用同样的心理学去建立一个有益的习惯——但它必须瞄准用户所声明的目标，而非运营方的营收。" } },
      { lens: "civilization", text: { en: "At population scale, attention-harvesting products don't just waste hours; they reshape what a society notices, fears and believes. When the most powerful products are paid to capture attention rather than serve it, the externality is collective — a civilization that is more anxious, more divided, and easier to steer.", zh: "在人口尺度上，收割注意力的产品，不只是浪费时间；它们重塑着一个社会注意什么、惧怕什么、相信什么。当最强大的那些产品，因「捕获」而非「服务」注意力而获报酬，其外部性是集体性的——一个更焦虑、更分裂、也更易被操纵的文明。" } },
    ],
  },
  {
    key: "products-that-decide",
    q: { en: "What changes when a product can decide and act?", zh: "当一个产品能够决策、能够行动，什么改变了？" },
    views: [
      { lens: "strategist", text: { en: "The interface dissolves and the relationship inverts. You stop operating the product and start delegating to it — describing an outcome instead of performing steps. Value shifts from features you use to goals it achieves, and trust becomes the scarcest input, because you can no longer see every step it takes on your behalf.", zh: "界面溶解了，关系反转了。你不再操作产品，而开始把事情委托给它——你描述一个结果，而非执行一连串步骤。价值从「你使用的功能」转向「它达成的目标」，而信任，成为最稀缺的输入，因为你已无法看见它代你所走的每一步。" } },
      { lens: "industrial", text: { en: "Production itself becomes a thinking product. When the factory can design, schedule and run itself, the marginal cost of a custom object falls toward the cost of a standard one, and the old trade-off between scale and personalization weakens. The bottleneck moves from making to deciding what is worth making.", zh: "生产本身，成为一件会思考的产品。当工厂能自行设计、排程、运行，一件定制物件的边际成本，便朝着一件标准物件的成本下落，而「规模」与「个性化」之间那个古老的取舍随之松动。瓶颈，从「制造」移向「决定什么值得制造」。" } },
      { lens: "civilization", text: { en: "For ten thousand years products were passive — they waited to be used. An acting product is a new kind of entity in the world: capability that pursues goals on its own. This is the great prize and the great hazard of the century. The design problem is no longer usability; it is keeping products that decide aligned with the humans they decide for.", zh: "一万年来，产品都是被动的——它们等待被使用。一个会行动的产品，是世界上一种新的实体：自行追逐目标的能力。这是本世纪最大的奖赏，也是最大的隐患。设计难题已不再是「好用」；而是让那些「会做决定」的产品，与它们替之做决定的人类，保持一致。" } },
    ],
  },
  {
    key: "merge-consciousness",
    q: { en: "Will products become extensions of consciousness?", zh: "产品会成为意识的延伸吗？" },
    views: [
      { lens: "ux", text: { en: "They already are, in degree. A phone is a prosthetic memory we panic to lose; glasses that caption the world would be a prosthetic sense. As the interface moves from the hand to the body to the mind, the lag between intention and action vanishes — and a tool with no lag is hard to tell apart from a faculty of your own.", zh: "在程度上，它们已经是了。手机，是一段我们一旦失去便会恐慌的义肢记忆；为世界加字幕的眼镜，将是一种义肢感官。当界面从手、移到身体、移到心智，意图与行动之间的延迟便消失了——而一件没有延迟的工具，很难与你自身的一种官能区分开来。" } },
      { lens: "civilization", text: { en: "The same fact, seen from the other side, is a warning. When a product becomes an organ, whoever controls the product gains a foothold inside the person — over attention, memory, perception, even intention. Externalizing a faculty into a product you don't control means renting back a part of your own mind.", zh: "同一桩事实，从另一面看，是一个警告。当一个产品成为一个器官，谁控制那个产品，谁就在那个人体内获得了一处立足点——对注意、记忆、感知，乃至意图。把一种官能外化进一个你并不掌控的产品，意味着把你自己心智的一部分，租了回来。" } },
      { lens: "strategist", text: { en: "Whether it amplifies or owns us turns on a design choice we are making now: does the merged product serve the person it is fused to, or the party that built it? An extension that answers to you enlarges your agency; a prosthetic you cannot remove and do not control quietly narrows it. Same technology, opposite outcomes.", zh: "它究竟是放大我们、还是占有我们，取决于一个我们此刻正在做的设计选择：那个融合的产品，服务于它所融入的那个人，还是服务于造它的那一方？一个对你负责的延伸，扩大你的能动性；一个你无法摘除、又无法掌控的义肢，则悄悄收窄它。同样的技术，相反的结局。" } },
    ],
  },
];

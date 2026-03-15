export type CtaLink = {
	label: string;
	href: string;
	external?: boolean;
};

export type SectionLink = {
	id: string;
	label: string;
	index: string;
};

export type FeatureItem = {
	id: string;
	index: string;
	title: string;
	description: string;
	signal: string;
};

export type MediaItem = {
	id: string;
	label: string;
	title: string;
	description: string;
	gradient: string;
};

export const sectionLinks: SectionLink[] = [
	{ id: 'hero', label: '入口', index: '00' },
	{ id: 'concept', label: '世界观', index: '01' },
	{ id: 'features', label: '体验', index: '02' },
	{ id: 'gallery', label: '场景', index: '03' },
	{ id: 'signal', label: '信号', index: '04' },
	{ id: 'final-cta', label: '联络', index: '05' },
];

export const gameContent = {
	siteMeta: {
		title: 'PROJECT: ASCENT',
		description:
			'一个受《镜之边缘》视觉语言启发的原创游戏官网单页原型，以白昼极简都市和信号红路径构建沉浸式品牌体验。',
		themeColor: '#f6f7fb',
	},
	hero: {
		eyebrow: '城市导视 / BUILD 01',
		gameName: 'PROJECT: ASCENT',
		tagline: '在被校准的白色城域里，以速度、视线与偏差重新定义自由。',
		summary:
			'这是一款高速都市动作叙事游戏。你沿着楼顶、幕墙、检修通道和失控的公共系统穿行，在被精密秩序包裹的高空之上，为自己找出一条不被规划的路线。',
		primaryCta: { label: '查看开发信号', href: '#signal' },
		secondaryCta: { label: '进入联系区', href: '#final-cta' },
	},
	sections: {
		concept: {
			kicker: '01 / WORLD',
			title: '不是每一条路线都被允许，但每一面墙都在提供答案。',
			body:
				'城市追求洁净、效率与可预测性，所有路径都被整理成最优解。你要做的恰恰相反：观察摄像头盲区、追踪高空服务线、利用建筑表皮的折角和反射，找到那些系统没有命名的通路。',
			points: [
				'白昼极简的城市界面，隐藏着持续运作的控制逻辑。',
				'信息与空间是同一件事：标识、线条、隔断和视野都在叙事。',
				'沉浸感来自连续的构图、节奏和压迫感，而不是堆叠特效。',
			],
		},
		features: {
			kicker: '02 / EXPERIENCE',
			title: '让运动本身成为阅读世界的方法。',
			body:
				'首版页面围绕三个感知维度组织内容：移动、判断与暴露。它们既是玩法预期，也是整站视觉语言的骨架。',
		},
		gallery: {
			kicker: '03 / CITY SCANS',
			title: '用抽象构图先建立品牌气质，再把素材逐步替换进去。',
			body:
				'在素材尚未齐备的阶段，页面先用建筑切面、导视编号、光影层和程序化色块建立视觉记忆点。后续只需替换内容配置，不必推倒组件结构。',
		},
		signal: {
			kicker: '04 / PROJECT SIGNAL',
			title: '专业，但保持可掌控的工程边界。',
			body:
				'首版站点保持单页、静态输出和代码内维护的内容模型，不接 CMS，不做重型三维。这样可以把精力留给品牌表达，而不是留给后台系统。',
		},
		finalCta: {
			kicker: '05 / CONTACT',
			title: '如果你准备把自己的游戏放进这样的空间里，下一步就是替换内容而不是重做工程。',
			body:
				'当前文案和链接都集中在一个内容文件里，后续无论你是补上正式截图、预告片，还是改成真实游戏名，都只需要替换数据，不需要拆站重建。',
		},
	},
	features: [
		{
			id: 'momentum',
			index: 'A1',
			title: '势能驱动的路线选择',
			description:
				'速度不是数值炫技，而是阅读环境的方式。每次转向、跨越和落点都在重新组织视线与风险。',
			signal: 'MOVE',
		},
		{
			id: 'reading',
			index: 'A2',
			title: '导视系统即叙事系统',
			description:
				'箭头、编号、警示边界和结构线被转化为 UI 与场景语言的一部分，让玩家在同一个视觉系统里理解世界。',
			signal: 'READ',
		},
		{
			id: 'exposure',
			index: 'A3',
			title: '暴露感与压迫感并存',
			description:
				'大量白色留空让每一次停顿都更显眼。你并非藏在阴影里，而是不断暴露在秩序的目光之下。',
			signal: 'RISK',
		},
	] as FeatureItem[],
	media: [
		{
			id: 'scan-01',
			label: 'SCAN 01',
			title: 'ROOFLINE / 晴空高层',
			description:
				'高亮建筑切面与极少量红色路径形成首屏记忆点，适合替换为正式 KV 或楼顶追逐场景。',
			gradient:
				'linear-gradient(140deg, rgba(255,255,255,0.98) 10%, rgba(225,229,238,0.92) 38%, rgba(248,59,48,0.92) 39%, rgba(248,59,48,0.92) 43%, rgba(212,219,232,0.85) 44%, rgba(243,245,250,0.96) 100%)',
		},
		{
			id: 'scan-02',
			label: 'SCAN 02',
			title: 'SERVICE CORE / 管线截面',
			description:
				'用斜切面、编号和结构线强调路线判断，后续可替换为维修井、空中通道或电梯井内部的实机截图。',
			gradient:
				'linear-gradient(120deg, rgba(243,246,251,0.98) 0%, rgba(243,246,251,0.98) 28%, rgba(208,215,228,0.92) 28%, rgba(208,215,228,0.92) 50%, rgba(255,78,64,0.92) 50%, rgba(255,78,64,0.92) 55%, rgba(248,249,252,0.98) 55%, rgba(248,249,252,0.98) 100%)',
		},
		{
			id: 'scan-03',
			label: 'SCAN 03',
			title: 'CITY NOISE / 远景压迫',
			description:
				'加入更大范围的雾层、玻璃反光和远景标识，营造“看似洁净、实则高压”的都市氛围。',
			gradient:
				'linear-gradient(135deg, rgba(248,249,252,0.98) 0%, rgba(215,222,233,0.92) 36%, rgba(230,235,243,0.94) 36%, rgba(230,235,243,0.94) 62%, rgba(247,64,53,0.94) 62%, rgba(247,64,53,0.94) 70%, rgba(251,252,254,0.98) 70%, rgba(251,252,254,0.98) 100%)',
		},
	] as MediaItem[],
	projectInfo: {
		status: '原型阶段 / 品牌官网首版',
		platforms: ['PC', 'Steam', 'Cloud Demo Ready'],
		releaseWindow: '时间窗口待定',
		stack: ['Astro', 'React Islands', 'SCSS Modules', 'GSAP'],
		note:
			'默认部署到 Vercel，Cloudflare 负责域名、缓存和边缘层。内容集中维护在代码内，适合先把美学和氛围建立起来。',
	},
	links: {
		wishlist: { label: '愿望单入口', href: '#final-cta' },
		trailer: { label: '场景扫描', href: '#gallery' },
		community: { label: '开发信号', href: '#signal' },
		contact: {
			label: 'studio@project-ascent.dev',
			href: 'mailto:studio@project-ascent.dev',
			external: true,
		},
	},
};

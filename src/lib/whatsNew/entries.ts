import type { Lang } from "@/lib/i18n"

export type WhatsNewSection = {
  /** Section heading shown above its bullets */
  title: string
  bullets: string[]
}

export type WhatsNewCopy = {
  sections: WhatsNewSection[]
}

export type WhatsNewRelease = {
  version: string
  copy: WhatsNewCopy
}

/** Built-in bilingual release notes keyed by package.json version (no leading v). */
const ENTRIES: Record<string, Record<Lang, WhatsNewCopy>> = {
  "3.15.0": {
    zh: {
      sections: [
        {
          title: "🔍 搜索修复",
          bullets: [
            "修复：网易云搜索结果一片空白。上游停用了旧的歌曲搜索接口，改用与专辑、歌单搜索相同的接口",
            "修复：咪咕搜索不到歌曲。请求误开了歌词开关，接口只返回歌词不返回歌曲，现已关闭并补上正确的回退",
            "修复：从搜索结果点播放提示「无法播放，请换其他音源」。部分失效音源返回的死链抢在真实音源之前被当成了可用地址，现在探测不到内容就会拒绝并继续尝试下一个音源",
          ],
        },
        {
          title: "🎨 界面修复",
          bullets: [
            "修复：更新日志弹窗里同时出现两条滚动条",
            "修复：鼠标悬停更新日志的「知道了」和退出确认的「退出」按钮时，按钮上边缘会闪烁",
            "播放队列改用全应用统一的滚动条样式，不再显示粗的原生滚动条",
            "播放队列的「清空」按钮移到面板右上角关闭按钮下方，不再出现在打开面板时手指停留的位置，避免误触",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🔍 Search fixes",
          bullets: [
            "Fix: NetEase Cloud Music search returned nothing. Upstream retired the old song-search endpoint; it now uses the same one as album and playlist search",
            "Fix: Migu search found no songs. The request had the lyrics switch on, so the API returned only lyric results and no songs; it is off now and a proper fallback is in place",
            "Fix: playing from search results showed \"Can't play — try another source\". Some dead links from expired sources were treated as playable and won the race ahead of working sources; a URL whose content cannot be confirmed is now rejected and the next source is tried",
          ],
        },
        {
          title: "🎨 UI fixes",
          bullets: [
            "Fix: the changelog dialog showed two scrollbars at once",
            "Fix: the top edge of the changelog's \"Got it\" button and the exit dialog's \"Quit\" button flickered on hover",
            "The play queue now uses the app's shared scrollbar instead of a thick native one",
            "The play queue's Clear button moved under the close button at the top right, away from where your pointer rests when opening the panel",
          ],
        },
      ],
    },
  },
  "3.14.2": {
    zh: {
      sections: [
        {
          title: "🖱️ 按钮动效统一",
          bullets: [
            "所有按钮的图标动效统一成一套：悬停时图标轻轻上抬 1 像素并放大 4%，全应用一致",
            "修复：点击按钮时图标会往左偏一下（播放、收藏、播放模式等按钮都有）",
            "修复：按住按钮时它会越缩越小，按的时间越长缩得越厉害",
            "设置页左侧的导航标签现在也有悬停动效了，之前只有颜色变化",
          ],
        },
        {
          title: "🔥 热搜词云",
          bullets: [
            "修复：热搜关键词悬停和点击时都不会放大，完全没有反应",
          ],
        },
        {
          title: "🎧 播放",
          bullets: [
            "播放/暂停按钮点击时只切换图标，不再有额外的移动效果",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🖱️ Consistent button motion",
          bullets: [
            "Every button's icon now shares one motion: a 1px lift and 4% growth on hover, the same everywhere",
            "Fix: clicking a button nudged its icon sideways (play, favourite, play-mode and others)",
            "Fix: holding a button down kept shrinking it — the longer you pressed, the smaller it got",
            "The settings rail's tabs now respond to hover too; before they only changed colour",
          ],
        },
        {
          title: "🔥 Hot keywords",
          bullets: [
            "Fix: hot keywords did not grow on hover or on click — they had no reaction at all",
          ],
        },
        {
          title: "🎧 Playback",
          bullets: [
            "The play/pause button now only swaps its icon when clicked, with no extra movement",
          ],
        },
      ],
    },
  },
  "3.14.1": {
    zh: {
      sections: [
        {
          title: "📜 外部歌单",
          bullets: [
            "修复：打开酷狗的外部歌单只显示「暂无数据」，歌名和封面正常但一首歌都没有",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "📜 External playlists",
          bullets: [
            "Fix: opening a KuGou external playlist showed \"no data\" — the title and cover loaded, but no songs did",
          ],
        },
      ],
    },
  },
  "3.14.0": {
    zh: {
      sections: [
        {
          title: "🎧 迷你播放器",
          bullets: [
            "修复：播放列表放完后，迷你模式无法用快捷键退出，只能去找那个还原按钮",
            "修复：退出迷你模式时如果出错，会卡在 400×72 的无边框小窗里，只能重启",
            "修复：从全屏进入迷你模式再退出，窗口标题栏会被压在菜单栏下面",
            "修复：播放队列面板的单曲高度算错，哪怕只有一首歌也会出现滚动条，第 4 行还会被切掉",
            "修复：关闭队列面板后，贴边的唱片封面再也不会自动收起",
          ],
        },
        {
          title: "🎤 歌词与桌面歌词",
          bullets: [
            "修复：普通歌词在桌面歌词上显示成逐字卡拉OK效果，和歌词页、顶栏不一致",
            "修复：桌面歌词无法拖到第二块显示器",
            "修复：拔掉外接显示器后，桌面歌词会消失且再也调不出来",
            "修复：关闭桌面歌词后它仍在后台持续运行，长时间开着会白白耗电",
            "歌词源菜单不再每次打开都重新查询，第二次打开直接显示上次的结果",
          ],
        },
        {
          title: "⚡ 体验",
          bullets: [
            "修复：更新日志弹窗里鼠标移入内容区会出现多余的滚动条",
            "修复：播放按钮从「播放」变成「暂停」时图标会轻微偏移",
            "音质菜单去掉了顶部的「这首歌的播放音质」标题，打开就是音质列表",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🎧 Mini player",
          bullets: [
            "Fix: with the queue finished, the mini player could not be closed by shortcut — only the small restore button worked",
            "Fix: if exiting the mini player hit an error, the app was stuck in a 400×72 borderless window and needed a restart",
            "Fix: entering the mini player from fullscreen left the restored title bar tucked under the menu bar",
            "Fix: the mini queue panel was sized 1.5px short per row, so even a one-song queue grew a scrollbar and the fourth row was clipped",
            "Fix: after closing the queue panel, the docked cover no longer collapsed back on its own",
          ],
        },
        {
          title: "🎤 Lyrics & desktop lyrics",
          bullets: [
            "Fix: plain line-timed lyrics were shown with a word-by-word karaoke sweep on the desktop lyric, unlike the lyrics panel and top bar",
            "Fix: the desktop lyric could not be dragged to a second monitor",
            "Fix: unplugging an external display made the desktop lyric vanish with no way to bring it back",
            "Fix: after closing the desktop lyric it kept running in the background, draining power",
            "The lyric-source menu no longer re-runs the whole search every time — reopening it shows the previous result instantly",
          ],
        },
        {
          title: "⚡ Experience",
          bullets: [
            "Fix: hovering the changelog content showed a stray extra scrollbar",
            "Fix: the play icon shifted slightly when it changed to pause",
            "The per-song quality menu drops its heading and opens straight to the quality list",
          ],
        },
      ],
    },
  },
  "3.13.0": {
    zh: {
      sections: [
        {
          title: "🎵 歌词",
          bullets: [
            "修复：QQ 音乐的逐字歌词一直没有生效，会退回成普通逐行歌词",
            "修复：副歌重复的歌词会显示出时间戳，重复段落也不会跟着跳",
            "修复：超过 100 分钟的歌词后半段会丢失（DJ 串烧、有声书、现场）",
          ],
        },
        {
          title: "📜 列表与翻页",
          bullets: [
            "修复：搜索歌曲只能看到前 2 页，后面的翻不出来",
            "修复：搜索歌词结果往下滚动时出现大片空白",
            "搜索、热门专辑、热门歌单现在滚到底自动加载，不用再点按钮",
          ],
        },
        {
          title: "🎧 播放",
          bullets: [
            "修复：本地音乐如果是 192/256 kbps，重启后会丢失播放队列",
            "修复：清空播放队列后音乐还在播，单曲循环会卡住",
            "修复：快速切歌时内存占用持续升高",
          ],
        },
        {
          title: "🔒 安全",
          bullets: [
            "音源脚本的运行限制更严格，异常时会拒绝运行而不是带病运行",
            "导入配置文件时，新增或改动过的音源会以「停用」状态导入，需要你手动启用",
          ],
        },
        {
          title: "⚡ 体验",
          bullets: [
            "拖动进度条和音量条不再频繁写磁盘",
            "下载页在多个任务同时下载时更流畅",
            "暂停播放时，歌词页的特效不再继续耗电",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🎵 Lyrics",
          bullets: [
            "Fix: QQ Music's word-by-word lyrics never took effect and fell back to plain line-timed lyrics",
            "Fix: repeated choruses showed timestamps on screen and did not follow along",
            "Fix: lyrics past 100 minutes were lost (DJ sets, audiobooks, live recordings)",
          ],
        },
        {
          title: "📜 Lists & pagination",
          bullets: [
            "Fix: song search only showed the first 2 pages; the rest could not be loaded",
            "Fix: large blank areas appeared while scrolling search results",
            "Search, hot albums and hot playlists now load as you scroll — no button needed",
          ],
        },
        {
          title: "🎧 Playback",
          bullets: [
            "Fix: local music at 192/256 kbps lost the playback queue after a restart",
            "Fix: clearing the queue left the audio playing, and repeat-one could get stuck",
            "Fix: skipping tracks quickly kept increasing memory use",
          ],
        },
        {
          title: "🔒 Security",
          bullets: [
            "Tighter limits on source scripts; if something is wrong they refuse to run instead of running in an unsafe state",
            "Importing a config file now lands new or changed sources as disabled, so you enable them yourself",
          ],
        },
        {
          title: "⚡ Experience",
          bullets: [
            "Dragging the seek and volume sliders no longer writes to disk constantly",
            "The downloads page is smoother with several downloads at once",
            "The lyrics panel's effect no longer drains power while playback is paused",
          ],
        },
      ],
    },
  },
  "3.12.0": {
    zh: {
      sections: [
        {
          title: "📦 音源管理",
          bullets: [
            "新增：一键导出全部音源为一个配置文件，之后可以像普通音源文件一样直接拖回来导入，换机备份不用再一个个找原文件",
            "新增：一键排序，按测试结果把能用的音源排到前面、失效的沉到底部，不用再手动一个个拖动",
            "一键排序只在所有音源都测过之后才出现，避免把「还没测」的源当成「很差」的源排到后面",
          ],
        },
        {
          title: "🩺 音源测试",
          bullets: [
            "测试结果现在会记录每个平台是否真的拿到了播放链接，排序与状态图标都用这份结果",
          ],
        },
        {
          title: "🔒 安全",
          bullets: [
            "音源脚本的沙箱进一步收紧：禁止创建嵌套 Worker，网络请求只能经过受控通道",
            "重定向不再自动跟随，最多手动跟随 5 跳，每一跳都重新校验目标地址，避免公网地址跳到本机或内网",
            "主窗口权限收窄：文件读写范围不再允许任意路径，改为标准用户目录，或带音频/歌词/图片/脚本等扩展名的文件；你手动选择的库目录会单独授权",
          ],
        },
        {
          title: "🔧 其他",
          bullets: [
            "修复：Windows 上开发构建每次都会输出 MSVC 导入库提示，看起来像警告",
            "修复：从同步文件夹自动导入的音源不再直接启用，避免替换来的脚本在下次启动时静默运行",
            "修复：同步配置的校验更严格，异常的文件不会被当作有效配置",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "📦 Sources",
          bullets: [
            "New: export every source as a single config file, which can be dropped back in later just like a normal source file — no more hunting down the original files when switching machines",
            "New: one-click sort that moves working sources to the top and dead ones to the bottom by test result, instead of dragging each one by hand",
            "Sort only appears once every source has been tested, so an untested source is never mistaken for a bad one and pushed to the bottom",
          ],
        },
        {
          title: "🩺 Source testing",
          bullets: [
            "Test results now record whether each platform really returned a play URL; both sorting and the status icon use that result",
          ],
        },
        {
          title: "🔒 Security",
          bullets: [
            "Tighter source sandbox: nested Workers are refused and network access can only go through the controlled channel",
            "Redirects are no longer followed automatically — up to five are followed by hand, each hop re-validated, so a public URL cannot bounce to loopback or a private host",
            "The main window is narrowly permissioned: filesystem access no longer allows arbitrary paths — only standard user directories, or files with an audio, lyric, image or script extension; a library folder you pick is granted separately",
          ],
        },
        {
          title: "🔧 Other",
          bullets: [
            "Fix: Windows dev builds printed an MSVC import-library note that read like a warning",
            "Fix: sources auto-imported from a sync folder are no longer enabled straight away, so a replaced script cannot run silently on the next launch",
            "Fix: stricter validation of a synced config, so a malformed file is not treated as valid",
          ],
        },
      ],
    },
  },
  "3.11.4": {
    zh: {
      sections: [
        {
          title: "📝 歌词",
          bullets: [
            "修复：部分歌手的歌曲在其他平台搜不到歌词（例如 QQ 音乐的日语歌切到网易云/酷狗时显示无歌词）",
            "原因是同一个歌手在不同平台的名字不一样（QQ 音乐叫「爱缪」，网易云叫「あいみょん」），现在会先确认平台上的写法再匹配",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "📝 Lyrics",
          bullets: [
            "Fix: lyrics could not be found on other platforms for some artists (a Japanese song on QQ Music showed no lyrics when switching to NetEase/KuGou)",
            "The same artist is named differently per platform (爱缪 on QQ Music, あいみょん on NetEase); the platform's own spelling is now resolved before matching",
          ],
        },
      ],
    },
  },
  "3.11.3": {
    zh: {
      sections: [
        {
          title: "🍎 macOS 修复",
          bullets: [
            "修复：主窗口的阴影有时会消失（启动后、以及从迷你播放切回主窗口时），现在会稳定显示",
          ],
        },
        {
          title: "🎤 桌面歌词",
          bullets: [
            "修复：未锁定时悬停歌词，有时不显示「抓手」光标",
            "修复：拖动歌词时光标会变成普通箭头，现在全程保持「抓紧」的手型",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🍎 macOS fixes",
          bullets: [
            "Fix: the main window's shadow could disappear — at launch, and when returning from the mini player; it is now reliable",
          ],
        },
        {
          title: "🎤 Desktop lyrics",
          bullets: [
            "Fix: hovering the lyrics while unlocked sometimes showed no grab cursor",
            "Fix: dragging the lyrics turned the cursor into the default arrow; the closed hand is now kept for the whole drag",
          ],
        },
      ],
    },
  },
  "3.11.2": {
    zh: {
      sections: [
        {
          title: "🍎 macOS 修复",
          bullets: [
            "修复：从迷你播放切回主窗口后，主窗口的阴影会消失",
            "修复：菜单栏图标显示成一整块实心方块，现在会随浅色/深色模式自动反色，并与旁边的系统图标一致",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🍎 macOS fixes",
          bullets: [
            "Fix: returning from the mini player left the main window with no shadow",
            "Fix: the menu-bar icon rendered as a solid block; it is now a template image that inverts with light/dark mode and matches the system icons beside it",
          ],
        },
      ],
    },
  },
  "3.11.1": {
    zh: {
      sections: [
        {
          title: "🎧 Last.fm 喜欢",
          bullets: [
            "「收藏」页新增 Last.fm 标签，可以看到你在 Last.fm 上喜欢的全部歌曲（包括在网页版或手机 App 里喜欢的）",
            "支持搜索歌名或歌手，也可以按最近喜欢 / 歌名 / 歌手排序",
            "可以「播放全部」，把整个列表加入播放队列",
            "在「收藏」页收藏或取消收藏歌曲时，会同步更新 Last.fm 上的「喜欢」；可以在「设置 → Last.fm」里关闭",
          ],
        },
        {
          title: "🐛 播放修复",
          bullets: [
            "修复：播放某些平台的歌曲时，有时会播出另一首歌（歌曲不再被交给不支持该平台的音源脚本）",
            "修复：Last.fm 喜欢列表里的歌曲点击播放会提示「找不到」",
            "修复：Last.fm 的歌手名和平台写法不同（Aimyon / あいみょん / 爱缪），现在会先向平台询问它自己的写法再匹配",
            "修复：Last.fm 只记录第一个歌手，而平台会列出全部合作者（元 / 元、鱼骨妹），现在会逐个比对",
            "已经在「收藏」里的歌曲会直接播放收藏里的那一版，不再去搜索",
          ],
        },
        {
          title: "✨ 界面",
          bullets: [
            "修复：歌曲封面四周有一圈多余的黑边（封面和外框各画了一次边框）",
            "修复：「足迹」页的悬停提示浮在歌曲上方，现在会跟随鼠标显示",
            "「收藏」页的 Last.fm 标签与「歌曲」标签样式统一：悬停封面出现播放按钮，右侧按钮样式一致，并新增搜索框与排序",
            "「加载喜欢的歌曲」按钮改为与「足迹」页一致的刷新图标按钮",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🎧 Last.fm loves",
          bullets: [
            "The Favorites page gains a Last.fm tab showing every track you have loved on Last.fm, including ones loved on the website or in the app",
            "Search by title or artist, and sort by recently loved / title / artist",
            "Play all queues the whole list",
            "Favouriting or un-favouriting a song on the Favorites page also loves or un-loves it on Last.fm; turn this off under Settings → Last.fm",
          ],
        },
        {
          title: "🐛 Playback fixes",
          bullets: [
            "Fix: playing a song from some platforms could play a different song (a song is no longer handed to a source script that does not serve its platform)",
            "Fix: playing a track from the Last.fm loved list reported \"not found\"",
            "Fix: Last.fm spells artists differently from the platforms (Aimyon / あいみょん / 爱缪); the platform's own spelling is now asked for before matching",
            "Fix: Last.fm stores only the first artist while platforms credit everyone (元 / 元、鱼骨妹); each credited artist is now compared",
            "A song already in your Favorites plays that exact recording instead of being searched for",
          ],
        },
        {
          title: "✨ Interface",
          bullets: [
            "Fix: song covers had a stray black edge on all four sides (the cover and its frame each drew a border)",
            "Fix: the hover hint on the History page floated above the song; it now follows the pointer",
            "The Last.fm tab on Favorites now matches the Songs tab: the play button appears on the cover on hover, the trailing actions match, and it gains a search box and sorting",
            "\"Load loved tracks\" is now the same refresh icon button the History page uses",
          ],
        },
      ],
    },
  },
  "3.11.0": {
    zh: {
      sections: [
        {
          title: "🎧 Last.fm",
          bullets: [
            "新增 Last.fm 集成：可以把收听记录同步到你的 Last.fm 账号",
            "在「设置 → Last.fm」填入 API Key 与 Secret，再点「连接账号」在浏览器里授权即可",
            "「足迹」页新增 Last.fm 标签，可查看常听歌手、常听歌曲和最近记录，点击任意一条会在浏览器打开对应的 Last.fm 页面",
            "支持切换全部时间 / 近 7 天 / 近 1 个月 / 近 3 个月 / 近 12 个月",
            "可以分别关闭「记录播放」和「正在播放」；断网或 Last.fm 不可用时，记录会先排队，恢复后自动补传",
            "每次启动后第一次进入 Last.fm 标签会自动刷新一次，加载时显示占位骨架",
          ],
        },
        {
          title: "📌 记录准确性",
          bullets: [
            "修复：本地音乐只有匹配到在线歌曲后，才会以正确的歌手和歌名上报（之前文件名模式下会上报成「01 - 歌名」）",
            "修复：没有标签的本地文件不再以「未知歌曲 / 未知歌手」上报（这类记录会在 Last.fm 上堆成同一条垃圾记录）",
            "修复：正在播放状态现在会带上歌曲时长",
            "修复：一首歌播完后再播同一首，会重新上报正在播放（之前会被静默忽略，Last.fm 上一直挂着上一首）",
          ],
        },
        {
          title: "✨ 界面",
          bullets: [
            "播放栏和歌词页里过长的歌名、歌手名，鼠标悬停时会横向滚动显示完整内容",
            "「足迹」页的 Last.fm 标签与「歌曲 / 歌手 / 最近」保持一致的排版与筛选栏",
            "修复：设置侧栏的文字与图标没有垂直居中",
            "修复：「重新连接」按钮看起来比旁边的按钮大（实际尺寸相同，已统一视觉重量）",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🎧 Last.fm",
          bullets: [
            "New Last.fm integration: sync your listening history to your Last.fm account",
            "Add your API Key and Secret under Settings → Last.fm, then press Connect account to authorize in your browser",
            "A new Last.fm tab on the History page shows top artists, top tracks and recent plays; clicking a row opens that page on Last.fm",
            "Switch between All time / 7 days / 1 month / 3 months / 12 months",
            "Scrobbling and Now Playing can be toggled separately; if the network or Last.fm is unavailable, plays are queued and sent once it recovers",
            "The Last.fm tab refreshes once after each launch, with a loading placeholder while it does",
          ],
        },
        {
          title: "📌 Accuracy",
          bullets: [
            "Fix: local music is reported under its real artist and title once matched online (filename mode used to send \"01 - Title\")",
            "Fix: untagged local files are no longer reported as \"Unknown title / Unknown artist\" (they all collapsed into one junk entry on Last.fm)",
            "Fix: the Now Playing status now includes the track duration",
            "Fix: replaying the same song after it finished announces it again (it used to be silently skipped, leaving the previous track stuck on your profile)",
          ],
        },
        {
          title: "✨ Interface",
          bullets: [
            "Long song and artist names scroll horizontally on hover in the player bar and the lyrics page",
            "The Last.fm tab now matches the layout and filter bar of Songs / Artists / Recent",
            "Fix: the settings sidebar labels and icons were not vertically centred",
            "Fix: the Reconnect button looked larger than the button beside it (same size; their visual weight is now matched)",
          ],
        },
      ],
    },
  },
  "3.10.1": {
    zh: {
      sections: [
        {
          title: "🔁 播放",
          bullets: [
            "修复：单曲循环现在会一直循环下去，不再只播一遍就停住",
            "修复：歌单里只有一首歌时，列表循环和随机播放同样只会播一遍",
            "这两个问题出现在本地音乐、已缓存音频和 macOS / Linux 上；Windows 在线播放不受影响",
          ],
        },
        {
          title: "🎵 音源",
          bullets: [
            "修复：播放时不再向不支持该平台的音源脚本索取链接",
            "修复：点播 QQ 音乐等平台的歌曲时，可能播出另一位歌手的同名歌曲",
            "歌词和封面也遵循同样的规则，不会再配错",
          ],
        },
        {
          title: "📝 桌面歌词",
          bullets: [
            "修复：长句歌词两端的胶囊形状不再被截断成矩形",
            "切换「显示双行」后，当前句和之后的句子都能保持正确的胶囊形状",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🔁 Playback",
          bullets: [
            "Fix: repeat-one now keeps repeating instead of stopping after a single loop",
            "Fix: with only one song in the queue, repeat-all and shuffle also stopped after one play",
            "Both affected local music, cached audio and macOS / Linux; Windows streaming was unaffected",
          ],
        },
        {
          title: "🎵 Sources",
          bullets: [
            "Fix: playback no longer asks source scripts for platforms they do not serve",
            "Fix: playing a song from QQ Music could play a different artist's song with the same title",
            "Lyrics and covers follow the same rule, so they no longer mismatch",
          ],
        },
        {
          title: "📝 Desktop lyrics",
          bullets: [
            "Fix: the rounded capsule ends are no longer clipped into a rectangle on long lines",
            "Toggling Two lines now keeps the capsule shape correct for the current line and the ones after it",
          ],
        },
      ],
    },
  },
  "3.10.0": {
    zh: {
      sections: [
        {
          title: "🎚️ 单曲音质",
          bullets: [
            "点播放栏的音质徽章，可以只给这一首歌换音质，不影响其他歌曲的默认音质",
            "这个设置会记在本机，换歌单、点「播放全部」或重启后依然生效",
            "换音质时封面、歌词和播放进度不再闪动",
            "「设置 → 缓存」可查看已记住多少首，并一键清除",
          ],
        },
        {
          title: "⌨️ 快捷键",
          bullets: [
            "每个全局快捷键都能单独关闭：关闭后该组合键交还给其他软件，应用内快捷键仍然可用",
            "新增总开关，可一次性关闭全部全局快捷键",
            "修复：关闭全局快捷键后，它在软件内也不再生效（之前仍然会触发）",
            "快捷键列表的开关现在整齐对齐，且只有列表本身滚动",
          ],
        },
        {
          title: "▶️ 播放",
          bullets: [
            "修复：自动降级音质后，按空格可能再也无法继续播放",
            "修复：播放链接过期时会真正重试一次（之前静默失败）",
            "修复：播放失败时不再显示「Audio request failed (403)」这类英文原文",
            "修复：拖动进度条时不会再把空格键抢走",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🎚️ Per-song quality",
          bullets: [
            "Click the quality badge in the player bar to change the quality for one song only, leaving other songs on your default",
            "The choice is remembered on this device and survives switching playlists, pressing Play all, or restarting",
            "Switching quality no longer flashes the cover or resets the lyrics and position",
            "Settings → Cache shows how many choices are remembered, with a clear button",
          ],
        },
        {
          title: "⌨️ Shortcuts",
          bullets: [
            "Every global shortcut can be switched off on its own: the combo is released for other apps while the in-app binding keeps working",
            "A master switch turns all global shortcuts off at once",
            "Fix: a switched-off global shortcut no longer fires inside Museek either",
            "The shortcut list aligns its toggles, and only the list scrolls",
          ],
        },
        {
          title: "▶️ Playback",
          bullets: [
            "Fix: after an automatic quality downgrade, pressing Space could stop resuming playback entirely",
            "Fix: an expired play URL is now actually retried once instead of failing silently",
            'Fix: playback failures no longer show raw English such as "Audio request failed (403)"',
            "Fix: dragging the seek bar no longer steals the Space key",
          ],
        },
      ],
    },
  },
  "3.9.0": {
    zh: {
      sections: [
        {
          title: "👣 足迹",
          bullets: [
            "侧栏新增「足迹」页：听歌时长、歌曲/歌手排行和最近播放",
            "只在真正播放时计时；听满 30 秒（或短曲播完）才计入排行",
            "只保存在本机，不随配置同步；合作曲目会分别计入每位歌手",
            "最近播放按歌曲去重，并显示相对时间",
          ],
        },
        {
          title: "✨ 界面",
          bullets: [
            "播放控件用同一套弹性动效；窗口最小化 / 最大化 / 关闭保持静止",
            "对话框按内容高度居中，不再铺满窗口",
            "搜索框聚焦描边不再被工具栏裁切",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "👣 History",
          bullets: [
            "New History page in the sidebar: listen time, song/artist ranks, and recents",
            "Time counts only while playing; a ranked play counts after 30s, or when a short track finishes",
            "Stored on this device only — not in config sync; collaborations credit each artist",
            "Recents keep one row per song with a relative time",
          ],
        },
        {
          title: "✨ Interface",
          bullets: [
            "Playback icons share spring motion; window min/max/close stay still",
            "Dialogs stay content-sized instead of filling the window",
            "Search field focus ring is no longer clipped",
          ],
        },
      ],
    },
  },
  "3.8.0": {
    zh: {
      sections: [
        {
          title: "📁 本地音乐",
          bullets: [
            "导入 CUE 表时，一张整轨专辑会按曲目拆成可单独播放的片段，不用再切文件",
            "导入大专辑时不再卡住窗口；标签和时长在后台读取",
          ],
        },
        {
          title: "▶️ 播放",
          bullets: [
            "Windows 上播放本地文件和 CUE 分轨时直接从磁盘读，不再把整张专辑解码进内存",
          ],
        },
        {
          title: "💬 歌词",
          bullets: [
            "全屏沉浸时，右侧按钮和关闭会在鼠标停下后隐藏，移动再出现",
            "悬停封面可以把它保存到你选择的位置",
            "暂停时封面浮动也会停住",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "📁 Local music",
          bullets: [
            "A CUE sheet maps one album file into playable per-track clips — no splitting",
            "Importing a large album no longer freezes the window; tags and duration load in the background",
          ],
        },
        {
          title: "▶️ Playback",
          bullets: [
            "On Windows, local files and CUE clips stream from disk instead of decoding the whole album into memory",
          ],
        },
        {
          title: "💬 Lyrics",
          bullets: [
            "In immersive fullscreen, the side controls and close button hide after the pointer goes still",
            "Hover the cover to save it to a folder you choose",
            "The cover float pauses when playback is paused",
          ],
        },
      ],
    },
  },
  "3.7.4": {
    zh: {
      sections: [
        {
          title: "▶️ 播放",
          bullets: [
            "播完后会自动切到下一首",
            "点播放时更少误报网络错误；过期的播放链接会自动再试一次",
          ],
        },
        {
          title: "🎧 识曲",
          bullets: [
            "去掉 Beta 标记",
          ],
        },
        {
          title: "🪟 界面",
          bullets: [
            "关闭确认里的「退出」按钮悬停时不再抖动、缩小",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "▶️ Playback",
          bullets: [
            "The next track starts when a song ends",
            "Fewer false network errors on play; expired play URLs are retried once",
          ],
        },
        {
          title: "🎧 Recognize",
          bullets: [
            "The Beta badge is gone",
          ],
        },
        {
          title: "🪟 Interface",
          bullets: [
            "The Quit button on the close dialog no longer jumps or shrinks on hover",
          ],
        },
      ],
    },
  },
  "3.7.3": {
    zh: {
      sections: [
        {
          title: "💬 歌词",
          bullets: [
            "进度条贴在窗口底边；悬停显示指针所在位置的时间",
            "滚动歌词后会停两秒再跟回正在唱的那一行",
            "纯歌词模式下不再显示字号提示",
          ],
        },
        {
          title: "📁 本地音乐",
          bullets: [
            "大曲库列表改为窗口化渲染，页面更跟手",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "💬 Lyrics",
          bullets: [
            "Seek lives on a flush bar at the window bottom; hover shows the time under the cursor",
            "Scrolling lyrics waits two seconds before snapping back to the singing line",
            "The font-size hint is hidden in lyrics-only mode",
          ],
        },
        {
          title: "📁 Local music",
          bullets: [
            "Large libraries stay responsive by windowing the track list",
          ],
        },
      ],
    },
  },
  "3.7.2": {
    zh: {
      sections: [
        {
          title: "🍎 macOS",
          bullets: [
            "菜单栏托盘图标跟随系统浅色 / 深色，不再用应用内主题色绘制",
          ],
        },
        {
          title: "▶️ 播放队列",
          bullets: [
            "「播放全部」改为用当前列表重新开始队列，不再追加到旧队列后面",
            "从队列里删掉一首时，正在播放的那首会保持正确",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🍎 macOS",
          bullets: [
            "The menu-bar tray icon follows system light / dark instead of the in-app accent mark",
          ],
        },
        {
          title: "▶️ Play queue",
          bullets: [
            "Play all starts a new queue from the list you picked, instead of appending to the old one",
            "Removing a song from the queue keeps the now-playing track in place",
          ],
        },
      ],
    },
  },
  "3.7.1": {
    zh: {
      sections: [
        {
          title: "⬇️ 下载",
          bullets: [
            "已完成的下载可一键导入本地音乐；悬停显示图标",
            "进入下载页时后台检查文件是否还在，已删除的会标成「文件缺失」",
          ],
        },
        {
          title: "📁 本地音乐",
          bullets: [
            "进入本地页时后台检查文件是否还在，缺失或找回都会更新标记",
          ],
        },
        {
          title: "📋 歌单",
          bullets: [
            "打开过的收藏歌单会保存歌曲列表；远程被删后仍能打开和播放",
            "这份快照会随配置同步到其他设备",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "⬇️ Downloads",
          bullets: [
            "Import a finished download into Local music from a hover icon",
            "Opening Downloads checks files in the background and marks deleted ones as missing",
          ],
        },
        {
          title: "📁 Local music",
          bullets: [
            "Opening Local checks files in the background and updates missing or restored tracks",
          ],
        },
        {
          title: "📋 Playlists",
          bullets: [
            "Opened favorite playlists keep a song snapshot, so they still open and play if the remote list is deleted",
            "The snapshot syncs with your config to other devices",
          ],
        },
      ],
    },
  },
  "3.7.0": {
    zh: {
      sections: [
        {
          title: "📁 本地音乐",
          bullets: [
            "单曲「在线匹配」改为网易云候选列表，缺标签时可识曲；搜索中可取消",
            "未匹配的文件点播放不再偷偷上网补封面、歌手和歌词",
            "已匹配的歌曲按网易云目录搜歌词，其它平台也能出结果",
            "本地有损音质按真实码率显示 128K / 192K / 256K / 320K",
          ],
        },
        {
          title: "🎤 歌词",
          bullets: [
            "没有歌词时，底部播放栏的桌面歌词按钮会禁用",
            "桌面歌词的普通 LRC 会按整行用主题色填满",
          ],
        },
        {
          title: "📋 歌单",
          bullets: [
            "用链接打开的 QQ 个人歌单能正确列出歌曲",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "📁 Local music",
          bullets: [
            "Single-track Match online opens a NetEase picker, with fingerprint when tags are missing; you can cancel while it searches",
            "Unmatched files no longer look up cover, artist, or lyrics when you press play",
            "Matched tracks search lyrics as the bound NetEase song, so other platforms can appear too",
            "Local lossy files show 128K / 192K / 256K / 320K from the real bitrate",
          ],
        },
        {
          title: "🎤 Lyrics",
          bullets: [
            "The desktop lyrics button in the player bar is disabled when there are no lyrics",
            "Plain desktop LRC fills the whole line with the theme color",
          ],
        },
        {
          title: "📋 Playlists",
          bullets: [
            "QQ playlists opened from a personal or share link list their songs correctly",
          ],
        },
      ],
    },
  },
  "3.6.0": {
    zh: {
      sections: [
        {
          title: "🎤 歌词",
          bullets: [
            "卡拉 OK 只用平台原生逐字时间；普通歌词整行显示，不再估算逐字",
            "歌词页可切换网易云、酷我、酷狗、QQ 音乐、咪咕；播放时优先选有逐字的源",
            "去掉歌词时间轴微调，改从各平台里选一份更准的词",
          ],
        },
        {
          title: "📁 本地音乐",
          bullets: [
            "播放时补缺失封面和目录信息；勾选「显示原文件名」仍只锁定歌名",
            "无歌词的 BGM、播客不再错配其他歌曲的词；歌名和时长对不上就留空",
          ],
        },
        {
          title: "🏷️ 分类",
          bullets: [
            "全部分类菜单里，自定义分类可直接改名或删除",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🎤 Lyrics",
          bullets: [
            "Karaoke uses platform-native word timing only; plain lyrics stay whole-line",
            "Switch NetEase, KuWo, KuGou, QQ Music, or Migu on the lyrics page; playback prefers a word-timed source",
            "Timeline nudge is gone — pick another platform’s lyrics instead",
          ],
        },
        {
          title: "📁 Local music",
          bullets: [
            "Playing fills missing cover and catalog info; Show original filename still only locks the title",
            "Instrumental BGM and podcasts no longer get another song’s lyrics; weak title or duration matches stay empty",
          ],
        },
        {
          title: "🏷️ Categories",
          bullets: [
            "Rename or delete a custom category from the All Categories menu",
          ],
        },
      ],
    },
  },
  "3.5.3": {
    zh: {
      sections: [
        {
          title: "📁 本地音乐",
          bullets: [
            "导入立刻按文件名入列，封面和标签从文件后台补全，默认不上网",
            "只有点「在线匹配」或打开「导入时匹配」才会上网补缺；勾选「显示原文件名」只锁定歌名",
            "播放、勾选或取消「显示原文件名」都不会触发在线匹配",
          ],
        },
        {
          title: "⬇️ 下载",
          bullets: [
            "未设置下载目录时，「打开文件夹」会禁用，避免点了没反应",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "📁 Local music",
          bullets: [
            "Import lists filenames immediately; covers and tags fill from the file in the background with no network",
            "Online fill only from Match online or Match on import; Show original filename only locks the title",
            "Playing or toggling the filename checkbox never matches online",
          ],
        },
        {
          title: "⬇️ Downloads",
          bullets: [
            "Disable Open folder when no download directory is set",
          ],
        },
      ],
    },
  },
  "3.5.2": {
    zh: {
      sections: [
        {
          title: "🪟 Windows",
          bullets: [
            "修复打开数秒后闪退、拖窗口发滞：窗口显示改回界面线程",
            "主窗口被藏住时，点任务栏图标可以重新打开（缩略图按钮本来就能用）",
          ],
        },
        {
          title: "🎵 酷狗",
          bullets: [
            "搜索页点收藏只会收进当前这一首，不再一次收进多首同名版本",
          ],
        },
        {
          title: "🎶 歌词",
          bullets: [
            "歌词页封面下方可拖动播放进度，盖住底栏时也能微调位置",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🪟 Windows",
          bullets: [
            "Fix a crash and drag hitch a few seconds after launch by showing the window on the UI thread",
            "Clicking the taskbar icon restores a hidden main window (the thumbnail buttons already worked)",
          ],
        },
        {
          title: "🎵 KuGou",
          bullets: [
            "Favoriting a search result adds only that track, not every same-title version in the group",
          ],
        },
        {
          title: "🎶 Lyrics",
          bullets: [
            "Seek from a compact progress bar under the lyrics-page cover while the overlay hides the player bar",
          ],
        },
      ],
    },
  },
  "3.5.1": {
    zh: {
      sections: [
        {
          title: "⌨️ 快捷键",
          bullets: [
            "每项功能可同时设置应用内快捷键和全局热键，两套都能触发",
            "应用内默认单键：空格播放、方向键微调进度、P/N 切歌、M 静音、L 歌词、D 桌面歌词",
          ],
        },
        {
          title: "🔌 音源",
          bullets: [
            "音源只从本地文件导入（选择文件或拖入），不再支持粘贴链接",
          ],
        },
        {
          title: "🎶 歌词与评论",
          bullets: [
            "修复酷狗评论因空图片字段导致面板报错",
            "单行桌面歌词胶囊上下留白更均衡，评论标题不再被关闭按钮挡住",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "⌨️ Shortcuts",
          bullets: [
            "Each action can have an in-app shortcut and a global hotkey at the same time",
            "Simple in-app defaults: Space to play, arrows to seek, P/N to skip, M mute, L lyrics, D desktop lyrics",
          ],
        },
        {
          title: "🔌 Sources",
          bullets: [
            "Import source scripts from local files only (picker or drag-drop); link import is gone",
          ],
        },
        {
          title: "🎶 Lyrics and comments",
          bullets: [
            "Fix KuGou comments crashing when the API returns an empty images field",
            "Even padding on the single-line desktop lyric capsule, and the comments title no longer sits under the close button",
          ],
        },
      ],
    },
  },
  "3.5.0": {
    zh: {
      sections: [
        {
          title: "💬 评论",
          bullets: [
            "歌词页可查看网易云、酷我、酷狗、QQ 音乐、咪咕的歌曲评论，支持热评和最新",
            "打开评论时收起封面；「歌词独享」与评论互斥，不会三列挤在一起",
          ],
        },
        {
          title: "🎶 歌词",
          bullets: [
            "桌面歌词可显示双行：有翻译时显示译文，否则显示下一句",
            "桌面歌词颜色可跟随主题，也可自选",
            "重启后会立即请求当前歌曲歌词，不必先点播放",
          ],
        },
        {
          title: "⌨️ 快捷键",
          bullets: [
            "录制快捷键时先注销全局热键，避免系统抢走按键",
            "组合已被本软件占用时会明确提示",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "💬 Comments",
          bullets: [
            "Read song comments from NetEase, KuWo, KuGou, QQ Music, and Migu on the lyrics page, with Hot and Latest",
            "Opening comments hides the cover; Lyrics only and comments are exclusive so the three columns never crowd",
          ],
        },
        {
          title: "🎶 Lyrics",
          bullets: [
            "Desktop lyrics can show two lines: the translation when present, otherwise the upcoming line",
            "Desktop lyric color can follow the theme or a color you pick",
            "Lyrics for the restored song load at launch — no need to press Play first",
          ],
        },
        {
          title: "⌨️ Shortcuts",
          bullets: [
            "Recording a shortcut unregisters global hotkeys so the OS does not swallow the keys",
            "A clear prompt when the combo is already used by Museek",
          ],
        },
      ],
    },
  },
  "3.4.0": {
    zh: {
      sections: [
        {
          title: "💬 歌词",
          bullets: [
            "歌词页可用快进 / 快退微调时间轴（每步 0.5 秒），只存在本地缓存，清理缓存即清除",
            "把播放进度写入系统媒体会话，方便其他本地歌词软件跟词",
          ],
        },
        {
          title: "🎨 外观",
          bullets: [
            "默认跟随系统字体，不再捆绑中文衬线包",
            "可从本机已安装字体中选择；桌面歌词默认同软件字体，也可分开",
            "打开字体列表时会显示加载状态",
          ],
        },
        {
          title: "⌨️ 快捷键",
          bullets: [
            "播放控件悬停显示当前全局快捷键，不再写死组合",
          ],
        },
        {
          title: "🍎 macOS",
          bullets: [
            "Dock 图标显示播放进度；暂停时保留，播完或无效时隐藏",
            "继续稳住睡眠唤醒后的红绿灯位置",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "💬 Lyrics",
          bullets: [
            "Nudge the lyric timeline forward or back by 0.5s on the lyrics page; stored in local cache and cleared with it",
            "Publish playback position to the system media session so other local lyrics apps can follow along",
          ],
        },
        {
          title: "🎨 Appearance",
          bullets: [
            "Follow the system UI font by default; bundled CJK serif files are gone",
            "Pick from fonts installed on this device; desktop lyrics follow the app font unless you choose another",
            "The font list shows a loading state while system fonts are enumerated",
          ],
        },
        {
          title: "⌨️ Shortcuts",
          bullets: [
            "Hovering playback controls shows the current global hotkey instead of a hardcoded combo",
          ],
        },
        {
          title: "🍎 macOS",
          bullets: [
            "Dock icon shows playback progress; it stays while paused and hides when finished or invalid",
            "Keep traffic-light placement stable after sleep and wake",
          ],
        },
      ],
    },
  },
  "3.3.0": {
    zh: {
      sections: [
        {
          title: "⌨️ 快捷键",
          bullets: [
            "播放相关快捷键改为系统全局热键，最小化后也能用",
            "「设置 → 快捷键」可点击按键改组合；默认 Ctrl/⌘ + Shift",
            "Windows 的 Ctrl 与 Mac 的 ⌘ 会一起同步；可一键恢复默认",
          ],
        },
        {
          title: "▶️ 播放",
          bullets: [
            "重启后恢复上次队列、当前歌曲和进度；有缓存则直接可播，没有则等你按播放",
            "「设置 → 播放」可选启动进入的页面",
            "缓存音质低于偏好时会再试更高音质，不再被低码率缓存卡住",
            "无效音频链接时提示换其他音源",
          ],
        },
        {
          title: "🔌 音源",
          bullets: [
            "导入的音源在沙箱中运行，并限制可疑网络请求",
            "导入前会提示：只导入你信任的脚本",
          ],
        },
        {
          title: "🍎 macOS",
          bullets: [
            "修复睡眠唤醒后红绿灯按钮逐渐右移的问题",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "⌨️ Shortcuts",
          bullets: [
            "Playback shortcuts are now OS global hotkeys, including when Museek is minimized",
            "Change combos in Settings → Shortcuts by clicking a keycap; defaults use Ctrl/⌘ + Shift",
            "Windows Ctrl and Mac ⌘ stay in sync; restore defaults in one click",
          ],
        },
        {
          title: "▶️ Playback",
          bullets: [
            "Relaunch restores the last queue, current song, and position; play immediately from cache, or wait until you press play",
            "Choose the page that opens on launch in Settings → Playback",
            "If a cache is below your preferred quality, Museek tries a higher tier instead of staying stuck on 128k",
            "Invalid audio links now say to try another source",
          ],
        },
        {
          title: "🔌 Sources",
          bullets: [
            "Imported source scripts run in a sandbox, with junk network requests blocked",
            "Import shows a reminder to only add scripts you trust",
          ],
        },
        {
          title: "🍎 macOS",
          bullets: [
            "Fix traffic lights walking right after sleep and wake",
          ],
        },
      ],
    },
  },
  "3.2.1": {
    zh: {
      sections: [
        {
          title: "⬇️ 下载",
          bullets: [
            "修复下载完成后歌词、封面经常写不进文件的问题（Windows 拒绝访问）",
            "在内存中写入标签后再保存，M4A 等实际格式也能内嵌",
            "写入标签时进度条会显示「写入标签…」，不再提前到 100%",
            "修复部分更新后下载目录设置被清空的问题",
          ],
        },
        {
          title: "✨ 其它",
          bullets: [
            "歌单 / 专辑批量编辑可一键加入收藏",
            "删除本地歌曲时同步从播放队列移除",
            "顶栏歌词可点进歌词页，空白区域仍可拖动窗口",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "⬇️ Downloads",
          bullets: [
            "Fix lyrics and cover art often failing to embed after a download (Windows access denied)",
            "Write tags in memory before saving, including M4A when that is the real file format",
            "Progress shows “Writing tags…” instead of jumping to 100% too early",
            "Fix the download folder setting being cleared after some updates",
          ],
        },
        {
          title: "✨ Other",
          bullets: [
            "Batch-edit on playlists and albums can add songs to favorites",
            "Removing a local track also drops it from the play queue",
            "Click the top-bar lyric to open lyrics; empty space still drags the window",
          ],
        },
      ],
    },
  },
  "3.2.0": {
    zh: {
      sections: [
        {
          title: "🎧 听歌识曲",
          bullets: [
            "侧栏新增「识曲」页（Beta）：听一段旋律，找出对应歌曲",
            "支持麦克风或系统声音采集；桌面端可用时默认系统声音",
            "使用网易云指纹识别，匹配成功后以可播放曲目展示",
            "需手动开始聆听；识曲时会暂停 Museek 播放，避免采到本机播放声",
          ],
        },
        {
          title: "🍎 macOS",
          bullets: [
            "macOS 现已支持系统声音识曲（首次可能请求屏幕录制权限）",
            "修复播放时钟不稳导致主窗口空白 / 顶栏歌词异常的问题",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🎧 Song recognition",
          bullets: [
            "New Recognize page (Beta) in the sidebar — hear a clip and find the song",
            "Capture with Microphone or System audio; desktop defaults to system audio when available",
            "Powered by NetEase fingerprint matching; matches appear as playable tracks",
            "Starts only when you press listen; pauses Museek playback during capture for a clean sample",
          ],
        },
        {
          title: "🍎 macOS",
          bullets: [
            "System-audio recognition now works on macOS (may ask for Screen Recording permission)",
            "Fix unstable playback clock that could blank the main window or break top-bar karaoke",
          ],
        },
      ],
    },
  },
  "3.1.4": {
    zh: {
      sections: [
        {
          title: "🪟 Windows 媒体控制",
          bullets: [
            "系统媒体卡片统一显示为 Museek，避免与 WebView2 重复出现两张卡",
            "进程启动时设置应用身份，媒体信息归属更稳定",
          ],
        },
        {
          title: "🎤 歌词",
          bullets: [
            "点击顶栏歌词可打开歌词页",
            "歌词页封面高光与浮动动画在暂停时会停下，当前行字号更突出",
            "桌面歌词时间同步更稳，减少跳动与丢帧感",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🪟 Windows media controls",
          bullets: [
            "System media card shows as Museek only — no duplicate WebView2 session card",
            "App identity is set at process start so media metadata stays correctly owned",
          ],
        },
        {
          title: "🎤 Lyrics",
          bullets: [
            "Click the top-bar lyric line to open the lyrics page",
            "Lyrics-page cover shine/float pauses when playback pauses; active line is larger",
            "Desktop lyrics timing sync is steadier with fewer jumps",
          ],
        },
      ],
    },
  },
  "3.1.3": {
    zh: {
      sections: [
        {
          title: "🛠 构建",
          bullets: [
            "修复 pnpm workspace 配置，解除 3.1.2 发版 CI 卡在依赖缓存的问题",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🛠 Build",
          bullets: [
            "Fix pnpm workspace config that blocked the 3.1.2 release CI at dependency cache setup",
          ],
        },
      ],
    },
  },
  "3.1.2": {
    zh: {
      sections: [
        {
          title: "🍎 macOS / 播放",
          bullets: [
            "修复播放时钟导致的无限重渲染，避免主窗口空白 / 消失",
            "顶栏恢复逐字卡拉 OK（在稳定的播放时钟之上）",
            "更新 macOS 应用图标，四周留出安全边距，Dock 观感更轻",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🍎 macOS / Playback",
          bullets: [
            "Fix infinite re-renders from the playback clock that blanked the main window",
            "Restore word-by-word karaoke in the top bar on the stabilized clock",
            "Refresh the macOS app icon with a safer inset margin for a lighter Dock look",
          ],
        },
      ],
    },
  },
  "3.1.1": {
    zh: {
      sections: [
        {
          title: "🍎 macOS",
          bullets: [
            "修复播放时歌词加载导致主窗口空白 / 消失的问题",
            "顶栏改回整行歌词显示；歌词页与桌面歌词仍保留逐字卡拉 OK",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🍎 macOS",
          bullets: [
            "Fix the main window going blank / disappearing when lyrics load during playback",
            "Top bar uses plain lyric lines again; word karaoke remains in the lyrics page and desktop lyrics",
          ],
        },
      ],
    },
  },
  "3.1.0": {
    zh: {
      sections: [
        {
          title: "⬇️ 下载",
          bullets: [
            "下载的 MP3 / FLAC 可内嵌歌词与封面（默认开启）",
            "「设置 → 下载」新增内嵌歌词、内嵌封面开关",
            "元数据写入失败时仍算下载完成，并提示哪些未写入",
          ],
        },
        {
          title: "🎤 歌词",
          bullets: [
            "歌词页、桌面歌词与顶栏当前行支持逐字卡拉 OK 高亮",
            "换行过渡更顺滑；歌词页上下边缘更柔和，当前行不再突然放大",
          ],
        },
        {
          title: "▶️ 播放",
          bullets: [
            "播放中进度条更平滑，拖动与暂停时的时间同步更稳",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "⬇️ Downloads",
          bullets: [
            "Embed lyrics and cover art into MP3 / FLAC downloads (on by default)",
            "New Settings → Download toggles for embed lyrics and embed cover art",
            "If metadata write fails, the download still completes with a clear warning",
          ],
        },
        {
          title: "🎤 Lyrics",
          bullets: [
            "Word-by-word karaoke highlight in the lyrics panel, desktop lyrics, and top bar",
            "Smoother line transitions; softer panel edges, and the active line no longer jumps in size",
          ],
        },
        {
          title: "▶️ Playback",
          bullets: [
            "Smoother progress tracking while playing, with steadier seek / pause time sync",
          ],
        },
      ],
    },
  },
  "3.0.0": {
    zh: {
      sections: [
        {
          title: "🖥️ 桌面歌词",
          bullets: [
            "新增始终置顶的桌面歌词浮窗，可在其他应用工作时显示当前歌词",
            "播放栏或 Ctrl/⌘ + L 开关；Ctrl/⌘ + Shift + L 锁定 / 解锁（未聚焦也可用）",
            "可拖动位置、Ctrl/⌘ + 滚轮调字号；支持胶囊底与「设置 → 歌词」选项",
            "有逐字时间轴时按主题色做卡拉 OK 填色",
          ],
        },
        {
          title: "🎤 歌词体验",
          bullets: [
            "优先使用各平台原生逐字歌词（YRC / QRC / KRC / MRC 等），跟唱更贴人声",
            "主歌词页支持「歌词独享」布局，以及 Ctrl/⌘ + 滚轮调字号",
          ],
        },
        {
          title: "📁 本地音乐",
          bullets: [
            "每首歌可单独选择：智能识别歌名，或保留原文件名（跳过在线改写）",
          ],
        },
        {
          title: "🔍 搜索",
          bullets: [
            "切换平台或类型时不再残留上一次请求的旧结果",
            "咪咕搜索失败时自动回退，更稳定",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🖥️ Desktop lyrics",
          bullets: [
            "Always-on-top desktop lyrics overlay so you can follow along while using other apps",
            "Toggle from the player bar or with Ctrl/⌘ + L; lock/unlock with Ctrl/⌘ + Shift + L (works unfocused)",
            "Drag to move, Ctrl/⌘ + scroll to resize; optional capsule background and Settings → Lyrics options",
            "Theme-colored karaoke fill when word timings are available",
          ],
        },
        {
          title: "🎤 Lyrics",
          bullets: [
            "Prefer platform-native word timing (YRC / QRC / KRC / MRC, and more) for tighter karaoke",
            "Lyrics-only layout in the main lyrics view, plus Ctrl/⌘ + scroll font scaling",
          ],
        },
        {
          title: "📁 Local music",
          bullets: [
            "Per-track title mode: smart recognition, or keep the original filename (skip online rewrite)",
          ],
        },
        {
          title: "🔍 Search",
          bullets: [
            "Switching platform or result type no longer leaves stale rows from the previous request",
            "More reliable Migu search with automatic fallback",
          ],
        },
      ],
    },
  },
  "2.5.3": {
    zh: {
      sections: [
        {
          title: "🍎 macOS",
          bullets: [
            "冷启动时正确显示窗口阴影（不必再关窗后从托盘重开）",
            "「关闭时最小化到托盘」后，点击 Dock 图标可重新打开窗口",
            "菜单栏托盘图标跟随当前主题强调色（不仅是石墨深浅）",
          ],
        },
        {
          title: "🎨 外观与设置",
          bullets: [
            "设置侧栏各项增加语义图标",
            "主题配色「琥珀金」替换为「青石」，强调色文字对比更清晰",
          ],
        },
        {
          title: "▶️ 播放队列",
          bullets: [
            "收藏单曲与本地音乐的「加入队列」移至批量编辑工具栏，并对勾选项生效",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🍎 macOS",
          bullets: [
            "Window shadow appears correctly on cold start (no need to hide and reopen from the tray)",
            "After close-to-tray, clicking the Dock icon restores the main window",
            "Menu-bar tray icon follows the active accent palette (not only Graphite light/dark)",
          ],
        },
        {
          title: "🎨 Appearance & settings",
          bullets: [
            "Settings sidebar tabs now have semantic icons",
            "Replaced Amber accent with Teal for cleaner contrast on primary surfaces",
          ],
        },
        {
          title: "▶️ Play queue",
          bullets: [
            "Favorites songs and Local Music: “Add to queue” lives in batch-edit and applies to the selection",
          ],
        },
      ],
    },
  },
  "2.5.2": {
    zh: {
      sections: [
        {
          title: "▶️ 播放队列",
          bullets: [
            "「播放全部」改为追加到现有队列，不再清空",
            "收藏单曲与本地音乐支持加入当前播放队列",
          ],
        },
        {
          title: "🖥 托盘图标",
          bullets: [
            "macOS 菜单栏托盘图标适配浅色 / 深色外观（自动反白）",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "▶️ Play queue",
          bullets: [
            "“Play all” appends to the current queue instead of replacing it",
            "Add to queue from Favorites songs and Local Music",
          ],
        },
        {
          title: "🖥 Tray icon",
          bullets: [
            "macOS menu-bar tray icon adapts to light / dark appearance",
          ],
        },
      ],
    },
  },
  "2.5.1": {
    zh: {
      sections: [
        {
          title: "💬 顶栏问候",
          bullets: [
            "没有播放歌曲时，顶部歌词栏会显示温馨话语",
            "话语按时间段准备并随机切换，进入搜索、清空搜索或切换页面时也会更新",
          ],
        },
        {
          title: "✨ 体验",
          bullets: [
            "播放队列的遮罩会跟随主窗口圆角裁切，不再露出方形边角",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "💬 Warm welcome",
          bullets: [
            "Show a warm message in the top lyric bar when no song is playing",
            "Messages rotate by time of day and refresh when entering Search, clearing a search, or changing pages",
          ],
        },
        {
          title: "✨ Polish",
          bullets: [
            "The playback queue backdrop now follows the rounded app window instead of showing square corners",
          ],
        },
      ],
    },
  },
  "2.5.0": {
    zh: {
      sections: [
        {
          title: "💿 专辑",
          bullets: [
            "搜索支持专辑范围；侧栏新增专辑广场（平台切换 + 分类）",
            "收藏拆出专辑页签；详情可收藏，并显示发行月份",
            "从搜索进入详情后返回，会回到搜索结果",
          ],
        },
        {
          title: "✨ 体验",
          bullets: [
            "封面加载前显示柔和模糊占位，避免空白闪烁",
            "切换平台时分类栏始终保留「全部」，减少列表抖动",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "💿 Albums",
          bullets: [
            "Search albums; new Albums hub in the sidebar with platforms and categories",
            "Separate Favorites tab for albums; favorite from detail; show release month",
            "Back from an album opened via search returns to your search results",
          ],
        },
        {
          title: "✨ Polish",
          bullets: [
            "Soft blur placeholder while covers load",
            "Category bar keeps “All” when switching platforms — less layout jump",
          ],
        },
      ],
    },
  },
  "2.4.0": {
    zh: {
      sections: [
        {
          title: "🔇 静默启动",
          bullets: [
            "开机自启时可只留托盘图标，不弹出主窗口",
          ],
        },
        {
          title: "⬇️ 下载",
          bullets: [
            "底部播放栏与歌词页可为当前歌曲一键下载（可选音质）",
          ],
        },
        {
          title: "💾 播放缓存",
          bullets: [
            "已缓存歌曲再次播放更接近秒开；后台写入更稳，音质切换也能命中已有缓存",
          ],
        },
        {
          title: "🐶 酷狗歌单",
          bullets: [
            "支持用酷狗码导入自建歌单；打开外部歌单的说明改为各平台简短提示",
          ],
        },
        {
          title: "🪟 迷你播放 / 唱片",
          bullets: [
            "进出迷你窗与贴边唱片的过渡更流畅，卡顿更少",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🔇 Silent start",
          bullets: [
            "Optionally launch to the tray only at login — no main window popup",
          ],
        },
        {
          title: "⬇️ Download",
          bullets: [
            "Download the current track from the player bar or lyrics page (pick quality)",
          ],
        },
        {
          title: "💾 Playback cache",
          bullets: [
            "Cached tracks restart closer to instantly; warmer writes and quality-aware cache hits",
          ],
        },
        {
          title: "🐶 KuGou playlists",
          bullets: [
            "Import playlists via KuGou share codes; external-open hints moved into per-platform placeholders",
          ],
        },
        {
          title: "🪟 Mini player / vinyl",
          bullets: [
            "Smoother enter/exit morphs for the mini bar and docked vinyl peek",
          ],
        },
      ],
    },
  },
  "2.3.4": {
    zh: {
      sections: [
        {
          title: "📂 打开方式",
          bullets: [
            "修复右键用拾音打开时误报「无法读取本地文件」的权限问题",
            "重新打开已导入的歌会刷新封面；补全的封面会同步到正在播放",
            "打开文件时将窗口拉到前台，避免只在后台播放却看不见",
          ],
        },
        {
          title: "🪟 迷你播放器",
          bullets: [
            "播放列表高度随歌曲数量伸缩，最多约显示 4 首，超出可滚动",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "📂 Open with",
          bullets: [
            "Fix false “couldn’t read local file / check permissions” when opening via Open with",
            "Re-opening an imported track refreshes artwork; enriched covers sync to the player",
            "Bring Museek to the foreground when opening files so playback isn’t hidden in the background",
          ],
        },
        {
          title: "🪟 Mini player",
          bullets: [
            "Queue panel height follows the number of tracks (max ~4 rows, then scroll)",
          ],
        },
      ],
    },
  },
  "2.3.3": {
    zh: {
      sections: [
        {
          title: "📂 打开方式",
          bullets: [
            "设为默认打开后保持单实例：再双击歌曲会导入本地并立即播放，而不是再开一个窗口",
            "不支持的格式（如 wma）会明确提示，不再只亮窗口却无反馈",
          ],
        },
        {
          title: "💿 本地音乐",
          bullets: [
            "导入更快：并发扫描、进度显示；音质按实际编码识别（不再只看扩展名）",
            "同路径重新导入可清除「文件缺失」；内嵌封面与歌词（同目录 .lrc / 标签）更稳",
            "大文件播放改用资源协议，减少卡顿",
          ],
        },
        {
          title: "🎙 顶栏歌词",
          bullets: [
            "字号加大，并避免下行字母被裁切",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "📂 Open with",
          bullets: [
            "Single-instance: opening more songs imports them locally and plays immediately instead of spawning new windows",
            "Unsupported formats (e.g. wma) show a clear toast instead of a silent focus-only open",
          ],
        },
        {
          title: "💿 Local music",
          bullets: [
            "Faster imports with concurrency + progress; quality from real encoding (not just extension)",
            "Re-importing the same path clears “file missing”; embedded covers and lyrics (.lrc / tags) are more reliable",
            "Large local files play via the asset protocol to reduce hitching",
          ],
        },
        {
          title: "🎙 Top-bar lyrics",
          bullets: [
            "Larger type and no clipped descenders",
          ],
        },
      ],
    },
  },
  "2.3.2": {
    zh: {
      sections: [
        {
          title: "🎵 歌单",
          bullets: [
            "修复酷狗外部歌单加载失败；支持榜单链接（如 /yy/rank/home/1-6666.html）",
          ],
        },
        {
          title: "🪟 窗口",
          bullets: [
            "修复关闭确认里勾选「不再提醒」后仍会再次弹出的问题",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🎵 Playlists",
          bullets: [
            "Fix KuGou external playlist loading; chart links like /yy/rank/home/… now work",
          ],
        },
        {
          title: "🪟 Window",
          bullets: [
            "Fix: “Don’t remind me” on the close dialog may not stick",
          ],
        },
      ],
    },
  },
  "2.3.1": {
    zh: {
      sections: [
        {
          title: "📜 更新日志",
          bullets: [
            "修复 Mac 应用内更新后启动不弹出更新日志的问题",
          ],
        },
        {
          title: "⚙️ 设置",
          bullets: [
            "新增开机自启动开关（默认关闭，Windows / macOS 均可用）",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "📜 Changelog",
          bullets: [
            "Fix: changelog may not appear after an in-app update on Mac",
          ],
        },
        {
          title: "⚙️ Settings",
          bullets: [
            "New open-at-login toggle (off by default; Windows and macOS)",
          ],
        },
      ],
    },
  },
  "2.3.0": {
    zh: {
      sections: [
        {
          title: "🎧 迷你播放",
          bullets: [
            "一键缩成置顶小窗，贴到屏幕边缘后会收成旋转唱片",
            "悬停展开控制条和播放列表；失焦自动收起列表",
            "按 P 进出迷你模式",
          ],
        },
        {
          title: "🪟 窗口",
          bullets: [
            "任务栏标题跟界面语言走：中文「拾音」、英文 Museek",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🎧 Mini player",
          bullets: [
            "Shrink to an always-on-top bar; dock to an edge and it peeks as a spinning vinyl",
            "Hover to expand controls and the queue; the queue closes when you look away",
            "Press P to enter or exit",
          ],
        },
        {
          title: "🪟 Window",
          bullets: [
            "Taskbar title follows the UI language: 拾音 in Chinese, Museek in English",
          ],
        },
      ],
    },
  },
  "2.2.2": {
    zh: {
      sections: [
        {
          title: "🔊 播放",
          bullets: [
            "音量和静音会记住，重启不会再被拉回 100%",
          ],
        },
        {
          title: "📋 歌单",
          bullets: [
            "歌单详情可以批量勾选下载，自建歌单也行",
          ],
        },
        {
          title: "✨ 其它",
          bullets: [
            "窗口默认更大一点；升级后会提示本版更新日志",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🔊 Playback",
          bullets: [
            "Volume and mute stick across launches — no more jump back to 100%",
          ],
        },
        {
          title: "📋 Playlists",
          bullets: [
            "Batch-select and download from playlist detail (including your own lists)",
          ],
        },
        {
          title: "✨ Other",
          bullets: [
            "Slightly larger default window; upgrades can show this changelog once",
          ],
        },
      ],
    },
  },
  "2.2.1": {
    zh: {
      sections: [
        {
          title: "📌 托盘",
          bullets: [
            "最小化到托盘终于能真正藏起来，也不再占任务栏",
            "右键托盘可上一首 / 播放暂停 / 下一首，悬停能看到当前歌",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "📌 Tray",
          bullets: [
            "Hide-to-tray actually hides, and leaves the taskbar",
            "Right-click for prev / play-pause / next; hover shows the current track",
          ],
        },
      ],
    },
  },
  "2.2.0": {
    zh: {
      sections: [
        {
          title: "▶️ 播放器",
          bullets: [
            "进度条更跟手，播放时走动也更顺",
          ],
        },
        {
          title: "🏷️ 分类",
          bullets: [
            "本地音乐和收藏共用同一套分类界面",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "▶️ Player",
          bullets: [
            "Seek bar feels tighter; progress moves more smoothly while playing",
          ],
        },
        {
          title: "🏷️ Categories",
          bullets: [
            "Local music and favorites share one category UI",
          ],
        },
      ],
    },
  },
  "2.1.0": {
    zh: {
      sections: [
        {
          title: "🏷️ 歌曲分类",
          bullets: [
            "给喜欢的歌打分类，找歌更快",
            "本地缺文件时提示更清楚",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "🏷️ Song categories",
          bullets: [
            "Tag favorites so they’re easier to find",
            "Clearer prompts when a local file is missing",
          ],
        },
      ],
    },
  },
  "2.0.0": {
    zh: {
      sections: [
        {
          title: "💿 本地音乐",
          bullets: [
            "导入本机曲库，也能搜歌词",
            "下载列表更好用了一些",
          ],
        },
      ],
    },
    en: {
      sections: [
        {
          title: "💿 Local library",
          bullets: [
            "Import tracks from your computer, with lyric search",
            "Downloads list polish",
          ],
        },
      ],
    },
  },
}

function normalizeVersion(version: string): string {
  return version.replace(/^v/i, "")
}

/** Newest-first semver-ish sort (major.minor.patch numeric parts). */
function compareVersionsDesc(a: string, b: string): number {
  const pa = normalizeVersion(a).split(".").map((n) => Number.parseInt(n, 10) || 0)
  const pb = normalizeVersion(b).split(".").map((n) => Number.parseInt(n, 10) || 0)
  const len = Math.max(pa.length, pb.length)
  for (let i = 0; i < len; i++) {
    const d = (pb[i] ?? 0) - (pa[i] ?? 0)
    if (d !== 0) return d
  }
  return 0
}

export function getWhatsNew(version: string, lang: Lang): WhatsNewCopy | null {
  const key = normalizeVersion(version)
  return ENTRIES[key]?.[lang] ?? ENTRIES[key]?.zh ?? null
}

/** All known release notes, newest first. */
export function listWhatsNew(lang: Lang): WhatsNewRelease[] {
  return Object.keys(ENTRIES)
    .sort(compareVersionsDesc)
    .map((version) => ({
      version,
      copy: ENTRIES[version][lang] ?? ENTRIES[version].zh,
    }))
}

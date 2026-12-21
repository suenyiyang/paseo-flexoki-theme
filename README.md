# Paseo Flexoki

一张纸面，一套墨阶。为 Paseo 提供 **Flexoki Light** 和 **Flexoki Dark** 两个独立主题，优先使用 [suenyiyang.com 的 DESIGN.md](https://github.com/suenyiyang/suenyiyang.com/blob/b1d2cbb62a3f71aed843a134ef68ec86540c3c8c/DESIGN.md)，缺少的中性色阶取自 [Steph Ango 的原版 Flexoki](https://stephango.com/flexoki)。本插件的运行时 ID 是 `suenyiyang-flexoki-theme`，与[社区版](https://paseo.sh/plugins/alhassanaraouf/flexoki-theme)的 `paseo-flexoki-theme` 不同，可以同时安装。

## 安装与使用

需要 Paseo 0.21.6 或更高版本，且目标主机已开启插件。

~~~sh
paseo plugin install github:suenyiyang/paseo-flexoki-theme
~~~

私有仓库需要主机有相应 Git 凭证；也可以先克隆仓库，再运行 `paseo plugin install "$PWD"`。按客户端提示允许本插件，在 **Settings → Appearance** 选择 **Flexoki Light** 或 **Flexoki Dark**。

在插件的 **Flexoki accents** 设置页，分别输入浅色和深色的 `#RRGGBB`，按 **Save**。强调色同时控制焦点环和侧栏选中底色；**Reset** 恢复网站蓝。设置按 Paseo 主机持久化，客户端通过订阅接收变化。低对比度的自定义色会提示，但不会被悄悄改成其他颜色。

## 色彩映射

| 用途 | Flexoki Light | Flexoki Dark |
| --- | --- | --- |
| 窗口和侧栏 | `#FFFCF0` | `#100F0F` |
| 设置卡片、控件、侧栏悬停 | `#F2F0E5` | `#1C1B1A` |
| 主文字 | `#100F0F` | `#E6E4D9` |
| 次级说明（默认配色） | `#575653` | `#9F9D96` |
| 细线 | `#E6E4D9` | `#343331` |
| 默认强调色、焦点环 | `#205EA6` | `#4385BE` |
| 选中底色 | 20% 强调色混入纸面 | 32% 强调色混入纸面 |

Paseo 会把同一个弱文字 token 用于多个表面，无法逐项复刻网站的日期、正文、标题层级。这里从网站墨阶中选取在卡片、纸面和选中行上都达到 **4.5:1** 的文字色，而不是把浅灰进一步淡化。默认设置说明在卡片上的对比度为浅色 **6.42:1**、深色 **6.34:1**。插件只控制 Paseo 主题 API 开放的颜色；不替换字体、布局或应用自行控制的状态色。

## 开发

Node.js 22.6+。执行 `npm ci`、`npm run typecheck` 和 `npm test`。在本地目录安装后用 `paseo plugin reload suenyiyang-flexoki-theme` 加载修改。调色板和对比度逻辑在 `shared/palette.ts`；服务器只使用 Paseo 的设置和订阅接口，不访问第三方服务。

Flexoki 配色的 MIT 许可证见 [LICENSE-Flexoki](./LICENSE-Flexoki)。

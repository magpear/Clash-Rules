# Clash-Rules Windows v1.0.3

Windows 上的 Clash Verge Rev / Mihomo 覆写，适用于包含 `FlyintPro` 策略组的订阅。当前版本汇总电脑自定义分流，可作为换机和回退备份。Windows 版使用 13 个规则集，Niconico 保留网站、播放和直播域名。

| 匹配对象 | 策略 |
| --- | --- |
| 嘉立创 EDA Windows 客户端、LCEDA / EasyEDA 及嘉立创、立创商城相关服务 | DIRECT |
| 华南师范大学 `scnu.edu.cn` 及子域 | DIRECT |
| Minecraft / Xbox 登录、官方资源、常用下载和模组源 | DIRECT |
| DLsite、Niconico | `Clash-Rules-JP` 日本节点组 |
| WeGame、英雄联盟、三角洲行动、Deadlock、蓝色星原、鹰角启动器和相关游戏流量 | DIRECT |
| Steam、QQ、DeepSeek Harness 的对应进程 | DIRECT |
| ChatGPT 及所需域名、Codex 进程 | `GPT-Proxy` |
| Instagram、X、Telegram 等敏感服务 | `Clash-Rules-Sensitive` |
| SCP 中文站、原有兼容域名 | `FlyintPro` |

使用 Clash Verge Rev 的订阅级脚本，将此版本覆写应用到原始的 FlyintPro 订阅。已有电脑本地脚本可保留用于回退。迁移时切换脚本后重新更新原始订阅，对旧脚本生成的配置直接套用新版可能遇到规则集同名冲突。

```text
https://raw.githubusercontent.com/magpear/Clash-Rules/windows-v1.0.3/override.js
```

规则集使用 Mihomo HTTP rule-provider，每小时检查一次，首次离线时使用脚本内置规则。指定 EDA 和 Minecraft 域名由系统 DNS 解析，DLsite 和 Niconico 使用日本组解析。策略组从订阅现有节点生成。同名 GPT 策略组可沿用订阅设置。

公开备份包含可迁移规则、覆写和说明。订阅、节点、令牌、真实安装路径以及两个本机专用 Node.js 路径例外保存在电脑本地。游戏和 EDA 的公开规则按程序名、通用目录或服务域名匹配，非标准安装位置可在本地附加精确路径。

[嘉立创 EDA 官方客户端指南](https://prodocs.lceda.cn/cn/quick-start.html)

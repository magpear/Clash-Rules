// Clash-Rules for Windows v1.0.2
function main(config) {
  if (!Array.isArray(config.rules) ||
      !config["proxy-groups"]?.some(group => group.name === "FlyintPro")) {
    return config;
  }

  const windows = [
    {
      "file": "windows-eda-direct",
      "policy": "DIRECT",
      "payload": [
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/](?:[^\\\\/]+[\\\\/])*(?:嘉立创EDA|LCEDA-Pro|EasyEDA-Pro)[\\\\/]",
        "PROCESS-NAME,lceda-pro.exe",
        "DOMAIN-SUFFIX,lceda.cn",
        "DOMAIN-SUFFIX,easyeda.com",
        "DOMAIN-SUFFIX,jlc.com",
        "DOMAIN-SUFFIX,jlcpcb.com",
        "DOMAIN-SUFFIX,szlcsc.com",
        "DOMAIN-SUFFIX,lcsc.com"
      ]
    },
    {
      "file": "windows-service-direct",
      "policy": "DIRECT",
      "payload": [
        "DOMAIN-SUFFIX,scnu.edu.cn",
        "DOMAIN,login.live.com",
        "DOMAIN,login.microsoftonline.com",
        "DOMAIN-SUFFIX,auth.xboxlive.com",
        "DOMAIN,sisu.xboxlive.com",
        "DOMAIN,api.minecraftservices.com",
        "DOMAIN,api.mojang.com",
        "DOMAIN,sessionserver.mojang.com",
        "DOMAIN,textures.minecraft.net",
        "DOMAIN,launchermeta.mojang.com",
        "DOMAIN,launcher.mojang.com",
        "DOMAIN,piston-meta.mojang.com",
        "DOMAIN,piston-data.mojang.com",
        "DOMAIN,libraries.minecraft.net",
        "DOMAIN,resources.download.minecraft.net",
        "DOMAIN,launchercontent.mojang.com",
        "DOMAIN,bmclapi2.bangbang93.com",
        "DOMAIN,bmclapi.bangbang93.com",
        "DOMAIN,meta.fabricmc.net",
        "DOMAIN,maven.fabricmc.net",
        "DOMAIN,maven.neoforged.net",
        "DOMAIN,maven.minecraftforge.net",
        "DOMAIN,api.modrinth.com",
        "DOMAIN,cdn.modrinth.com",
        "DOMAIN,edge.forgecdn.net",
        "DOMAIN,mediafilez.forgecdn.net"
      ]
    },
    {
      "file": "windows-dlsite",
      "policy": "Clash-Rules-JP",
      "udpGuard": true,
      "payload": [
        "DOMAIN-SUFFIX,dlsite.com",
        "DOMAIN-SUFFIX,dlsite.jp"
      ]
    },
    {
      "file": "windows-game-direct",
      "policy": "DIRECT",
      "payload": [
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/](?:[^\\\\/]+[\\\\/])*steamapps[\\\\/]common[\\\\/]Deadlock[\\\\/]",
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/](?:[^\\\\/]+[\\\\/])*AzurPromilia[\\\\/]",
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/](?:[^\\\\/]+[\\\\/])*Hypergryph Launcher[\\\\/]",
        "DOMAIN-SUFFIX,azurpromilia.manjuu.com",
        "DOMAIN-SUFFIX,syncstation.manjuu.com",
        "DOMAIN-SUFFIX,l2-syncstation.manjuu.com",
        "DOMAIN-SUFFIX,hypergryph.com",
        "DOMAIN-SUFFIX,hycdn.cn",
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/](?:Program Files(?: \\(x86\\))?[\\\\/])?WeGame[\\\\/]",
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/]WeGameApps[\\\\/]英雄联盟(?:（含经典模式）)?[\\\\/]",
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/]WeGameApps[\\\\/]rail_apps[\\\\/]DeltaForce(?:\\(2001918\\))?[\\\\/]",
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/]WeGameApps[\\\\/]downloading[\\\\/]",
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/]WeGameApps[\\\\/]common_apps[\\\\/]",
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/]Program Files[\\\\/]AntiCheatExpert[\\\\/]ACE-Service64\\.exe$",
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/]Program Files[\\\\/]AntiCheatExpert[\\\\/]SGuard[\\\\/]x64[\\\\/]SGuardSvc64\\.exe$",
        "PROCESS-PATH-REGEX,(?i)^[a-z]:[\\\\/]Program Files[\\\\/]AntiCheatExpert[\\\\/]SGuard[\\\\/]x64[\\\\/]SGuardUpdate64\\.exe$",
        "DOMAIN-SUFFIX,wegame.com.cn",
        "DOMAIN-SUFFIX,wegame.com",
        "DOMAIN-SUFFIX,wegame.qq.com",
        "DOMAIN-SUFFIX,wegame.gtimg.com",
        "DOMAIN-SUFFIX,df.qq.com",
        "DOMAIN-SUFFIX,lol.qq.com"
      ]
    }
  ];
  const edaDomains = ["lceda.cn","easyeda.com","jlc.com","jlcpcb.com","szlcsc.com","lcsc.com"];
  const minecraftDns = [
    "login.live.com",
    "login.microsoftonline.com",
    "+.auth.xboxlive.com",
    "sisu.xboxlive.com",
    "api.minecraftservices.com",
    "api.mojang.com",
    "sessionserver.mojang.com",
    "textures.minecraft.net",
    "launchermeta.mojang.com",
    "launcher.mojang.com",
    "piston-meta.mojang.com",
    "piston-data.mojang.com",
    "libraries.minecraft.net",
    "resources.download.minecraft.net",
    "launchercontent.mojang.com",
    "bmclapi2.bangbang93.com",
    "bmclapi.bangbang93.com",
    "meta.fabricmc.net",
    "maven.fabricmc.net",
    "maven.neoforged.net",
    "maven.minecraftforge.net",
    "api.modrinth.com",
    "cdn.modrinth.com",
    "edge.forgecdn.net",
    "mediafilez.forgecdn.net"
  ];
  const providerName = file => "clash-rules-" + file;
  const ruleUrl = file => "https://raw.githubusercontent.com/magpear/Clash-Rules/windows-v1.0.2/rules/" + file + ".yaml";
  const windowsRules = windows.flatMap(({file, policy, udpGuard}) => {
    const id = providerName(file);
    const rule = "RULE-SET," + id + "," + policy;
    return udpGuard ? [rule, "AND,((NETWORK,UDP),(RULE-SET," + id + ")),REJECT"] : [rule];
  });

  const priorProviders = config["rule-providers"] || {};
  for (const {file} of windows) {
    const current = priorProviders[providerName(file)];
    if (current && current.url !== ruleUrl(file)) {
      console.warn("A different Windows release is already applied. Apply this script to the original subscription.");
      return config;
    }
  }

  const existingRules = new Set(windowsRules);
  const synced = applySyncedClashRules({...config, rules: config.rules.filter(rule => !existingRules.has(rule))});
  if (!synced.rules.includes("RULE-SET,clash-rules-sync-gpt-proxy,GPT-Proxy") ||
      !synced["proxy-groups"]?.some(group => group.name === "Clash-Rules-JP")) {
    return config;
  }

  const providers = {...synced["rule-providers"]};
  for (const {file,payload} of windows) {
    const id = providerName(file);
    providers[id] = {
      type:"http", behavior:"classical", format:"yaml", url:ruleUrl(file), proxy:"FlyintPro",
      path:providers[id]?.path || "./rules/clash-rules-sync/" + file + ".yaml", interval:3600, payload,
    };
  }
  synced["rule-providers"] = providers;
  synced.rules = [...windowsRules, ...synced.rules];
  if (synced.dns?.enable) {
    const policy = {...synced.dns["nameserver-policy"]};
    for (const host of edaDomains) policy["+." + host] = "system";
    for (const host of minecraftDns) policy[host] = "system";
    for (const host of ["+.dlsite.com", "+.dlsite.jp"]) {
      policy[host] = "https://1.1.1.1/dns-query#Clash-Rules-JP";
    }
    synced.dns["nameserver-policy"] = policy;
  }
  return synced;
}

function applySyncedClashRules(config) {
  const raw = "https://raw.githubusercontent.com/magpear/Clash-Rules/windows-v1.0.2/rules/";
  const sources = [
  {
    "file": "proxy",
    "payload": [
      "DOMAIN,app-measurement.com"
    ]
  },
  {
    "file": "direct",
    "payload": [
      "DOMAIN,login.live.com",
      "DOMAIN,login.microsoftonline.com",
      "DOMAIN-SUFFIX,auth.xboxlive.com",
      "DOMAIN,sisu.xboxlive.com",
      "DOMAIN,api.minecraftservices.com",
      "DOMAIN,api.mojang.com",
      "DOMAIN,sessionserver.mojang.com",
      "DOMAIN,textures.minecraft.net"
    ]
  },
  {
    "file": "proxy-scp",
    "payload": [
      "DOMAIN,scp-wiki-cn.wikidot.com",
      "DOMAIN,scp-wiki-cn.wdfiles.com"
    ]
  },
  {
    "file": "gpt-proxy",
    "payload": [
      "DOMAIN-SUFFIX,openai.com",
      "DOMAIN-SUFFIX,chatgpt.com",
      "DOMAIN-SUFFIX,oaistatic.com",
      "DOMAIN-SUFFIX,oaiusercontent.com",
      "DOMAIN-SUFFIX,oaistatsig.com",
      "DOMAIN,cdn.openaimerge.com",
      "DOMAIN,cdn.workos.com",
      "DOMAIN,forwarder.workos.com",
      "DOMAIN,frontend-apps-multi-region.workos.com",
      "DOMAIN,images.workoscdn.com",
      "DOMAIN,setup.workos.com",
      "DOMAIN,workos.imgix.net",
      "DOMAIN,challenges.cloudflare.com"
    ]
  },
  {
    "file": "direct-loopback",
    "payload": [
      "IP-CIDR,127.0.0.0/8,no-resolve",
      "IP-CIDR6,::1/128,no-resolve"
    ]
  },
  {
    "file": "reject",
    "payload": []
  },
  {
    "file": "apps-gpt",
    "payload": [
      "PROCESS-NAME,com.openai.chatgpt"
    ]
  },
  {
    "file": "apps-sensitive",
    "payload": [
      "PROCESS-NAME,com.instagram.android",
      "PROCESS-NAME,com.instagram.lite",
      "PROCESS-NAME,com.twitter.android",
      "PROCESS-NAME,com.facebook.katana",
      "PROCESS-NAME,com.facebook.lite",
      "PROCESS-NAME,com.facebook.orca",
      "PROCESS-NAME,com.whatsapp",
      "PROCESS-NAME,com.whatsapp.w4b",
      "PROCESS-NAME,org.telegram.messenger",
      "PROCESS-NAME,org.telegram.messenger.web",
      "PROCESS-NAME,com.google.android.apps.bard"
    ]
  },
  {
    "file": "sensitive-domains",
    "payload": [
      "DOMAIN-SUFFIX,threads.net",
      "DOMAIN-SUFFIX,threads.com",
      "DOMAIN-SUFFIX,meta.com",
      "DOMAIN-SUFFIX,meta.ai",
      "DOMAIN-SUFFIX,messenger.com",
      "DOMAIN-SUFFIX,m.me",
      "DOMAIN-SUFFIX,x.com",
      "DOMAIN-SUFFIX,twitter.com",
      "DOMAIN-SUFFIX,twimg.com",
      "DOMAIN-SUFFIX,t.co",
      "DOMAIN-SUFFIX,telegram.org",
      "DOMAIN-SUFFIX,t.me",
      "DOMAIN-SUFFIX,telegram.me",
      "DOMAIN-SUFFIX,telegra.ph",
      "DOMAIN-SUFFIX,telesco.pe",
      "DOMAIN-SUFFIX,gemini.google.com",
      "DOMAIN-SUFFIX,gemini.google",
      "DOMAIN,aistudio.google.com",
      "DOMAIN,ai.google.dev",
      "DOMAIN,generativelanguage.googleapis.com"
    ]
  },
  {
    "file": "meta-upstream",
    "payload": [
      "DOMAIN-SUFFIX,instagram.com",
      "DOMAIN-SUFFIX,cdninstagram.com",
      "DOMAIN-SUFFIX,ig.me",
      "DOMAIN-SUFFIX,facebook.com",
      "DOMAIN-SUFFIX,facebook.net",
      "DOMAIN-SUFFIX,fb.com",
      "DOMAIN-SUFFIX,fb.me",
      "DOMAIN-SUFFIX,fbcdn.net",
      "DOMAIN-SUFFIX,fbsbx.com",
      "DOMAIN,fbcdn-a.akamaihd.net",
      "DOMAIN-SUFFIX,whatsapp.com",
      "DOMAIN-SUFFIX,whatsapp.net",
      "DOMAIN-SUFFIX,wa.me",
      "DOMAIN-SUFFIX,whatsappbrand.com"
    ]
  },
  {
    "file": "niconico-jp",
    "payload": [
      "PROCESS-NAME,jp.nicovideo.android",
      "PROCESS-NAME,jp.co.dwango.nicocas",
      "DOMAIN-SUFFIX,nicovideo.jp",
      "DOMAIN-SUFFIX,nimg.jp",
      "DOMAIN-SUFFIX,nico.ms",
      "DOMAIN-SUFFIX,nicochannel.jp",
      "DOMAIN-SUFFIX,dmc.nico"
    ]
  }
];
  const fallbackGroups = [
  {
    "type": "fallback",
    "url": "https://api.openai.com/v1/models",
    "interval": 300,
    "lazy": true,
    "timeout": 6000,
    "expected-status": "401",
    "empty-fallback": "REJECT",
    "name": "GPT-Proxy",
    "proxies": [
      "GPT-TW",
      "GPT-JP",
      "GPT-KR"
    ]
  },
  {
    "type": "fallback",
    "url": "https://api.openai.com/v1/models",
    "interval": 300,
    "lazy": true,
    "timeout": 6000,
    "expected-status": "401",
    "empty-fallback": "REJECT",
    "name": "GPT-TW",
    "include-all-proxies": true,
    "exclude-type": "direct",
    "filter": "(?i)^(Taiwan|台湾|台灣)"
  },
  {
    "type": "fallback",
    "url": "https://api.openai.com/v1/models",
    "interval": 300,
    "lazy": true,
    "timeout": 6000,
    "expected-status": "401",
    "empty-fallback": "REJECT",
    "name": "GPT-JP",
    "include-all-proxies": true,
    "exclude-type": "direct",
    "filter": "(?i)^(Japan|日本)"
  },
  {
    "type": "fallback",
    "url": "https://api.openai.com/v1/models",
    "interval": 300,
    "lazy": true,
    "timeout": 6000,
    "expected-status": "401",
    "empty-fallback": "REJECT",
    "name": "GPT-KR",
    "include-all-proxies": true,
    "exclude-type": "direct",
    "filter": "(?i)^(SouthKorea|Korea|韩国|韓國)"
  }
];
  const rules = config.rules;
  const groups = config["proxy-groups"] || [];
  const proxies = config.proxies || [];
  const existingProviders = config["rule-providers"] || {};
  const flyint = "FlyintPro";
  const gpt = "GPT-Proxy";
  const sensitive = "Clash-Rules-Sensitive";
  const japan = "Clash-Rules-JP";
  const providerName = file => "clash-rules-sync-" + file;
  const ref = (file, policy) => "RULE-SET," + providerName(file) + "," + policy;
  const udpGuard = file => "AND,((NETWORK,UDP),(RULE-SET," + providerName(file) + ")),REJECT";
  const startsWith = prefix => prefix.every((rule, index) => rules[index] === rule);

  if (!Array.isArray(rules) || !groups.some(group => group.name === flyint)) {
    console.warn("Clash-Rules requires a rule list and the FlyintPro group.");
    return config;
  }

  let extraGroups = [];
  const names = new Set([...groups, ...proxies].map(item => item.name));
  if (!groups.some(group => group.name === gpt)) {
    if (fallbackGroups.some(group => names.has(group.name))) {
      console.warn("Clash-Rules could not resolve the GPT-Proxy group.");
      return config;
    }
    extraGroups = fallbackGroups;
  }

  const oldPrefix = [
    ref("proxy", flyint),
    ref("direct", "DIRECT"),
    ref("proxy-scp", flyint),
    "PROCESS-NAME,steam.exe,DIRECT",
    "PROCESS-NAME,steamwebhelper.exe,DIRECT",
    "PROCESS-NAME,steamservice.exe,DIRECT",
    "PROCESS-NAME,QQ.exe,DIRECT",
    "PROCESS-NAME,DeepSeek Harness.exe,DIRECT",
    ref("gpt-proxy", gpt),
    ref("direct-loopback", "DIRECT"),
    "PROCESS-NAME,codex.exe,GPT-Proxy",
    "PROCESS-NAME,ChatGPT.exe,GPT-Proxy",
    ref("reject", "REJECT"),
  ];
  const protect = (file, policy) => [ref(file, policy), udpGuard(file)];
  const gptIndex = oldPrefix.indexOf(ref("gpt-proxy", gpt));
  const prefixHead = [
    ...protect("apps-gpt", gpt),
    ...protect("apps-sensitive", sensitive),
    // Existing Windows DIRECT process rules still take precedence over domain-only matching.
    ...oldPrefix.slice(0, gptIndex),
    ...protect("sensitive-domains", sensitive),
    ...protect("meta-upstream", sensitive),
    ...protect("gpt-proxy", gpt),
  ];
  const prefixTail = oldPrefix.slice(gptIndex + 1);
  const previousPrefix = [...prefixHead, ...prefixTail];
  const prefix = [...prefixHead, ...protect("niconico-jp", japan), ...prefixTail];
  let originalRules = rules;
  const alreadySynced = startsWith(prefix);
  const previouslySynced = startsWith(previousPrefix);
  if (alreadySynced) {
    originalRules = rules.slice(prefix.length);
  } else if (previouslySynced) {
    originalRules = rules.slice(previousPrefix.length);
  } else if (startsWith(oldPrefix)) {
    originalRules = rules.slice(oldPrefix.length);
  }
  if (originalRules.some(rule => typeof rule === "string" && /^RULE-SET,clash-rules-sync-/.test(rule))) {
    console.warn("Clash-Rules found an existing injection in a different order.");
    return config;
  }
  if ((names.has(sensitive) && !alreadySynced && !previouslySynced) ||
      (names.has(japan) && !alreadySynced)) {
    console.warn("Clash-Rules proxy group name is already in use.");
    return config;
  }

  const eligibleTypes = new Set(["vless", "vmess", "trojan", "ss", "hysteria2", "tuic", "wireguard"]);
  const eligible = [...new Set(proxies
    .filter(proxy => proxy.udp === true && !proxy["dialer-proxy"] && eligibleTypes.has(proxy.type))
    .map(proxy => proxy.name))];
  const sensitiveGroup = {
    name: sensitive,
    type: "select",
    proxies: eligible.length ? eligible : ["REJECT"],
    "empty-fallback": "REJECT",
  };
  const japanNodes = eligible.filter(name =>
    /^(Japan\b|日本|🇯🇵|JP(?:[ _-]|$)|Tokyo\b|Osaka\b)/i.test(name));
  const japanGroup = {
    name: japan,
    type: "select",
    proxies: japanNodes.length ? japanNodes : ["REJECT"],
    "empty-fallback": "REJECT",
  };

  const providers = {};
  for (const source of sources) {
    const name = providerName(source.file);
    const url = raw + source.file + ".yaml";
    if (existingProviders[name] && existingProviders[name].url !== url) {
      console.warn("Clash-Rules provider name is already in use: " + name);
      return config;
    }
    providers[name] = {
      type: "http",
      behavior: "classical",
      format: "yaml",
      path: "./rules/clash-rules-sync/" + source.file + ".yaml",
      url,
      proxy: flyint,
      interval: 3600,
      payload: source.payload,
      // FlClash may normalize provider paths before running a second pass.
      ...(existingProviders[name]?.path ? { path: existingProviders[name].path } : {}),
    };
  }

  config["rule-providers"] = { ...existingProviders, ...providers };
  config.rules = [...prefix, ...originalRules];
  config["proxy-groups"] = [
    ...groups.filter(group => group.name !== sensitive && group.name !== japan),
    ...extraGroups,
    sensitiveGroup,
    japanGroup,
  ];
  if (config["find-process-mode"] === "off") config["find-process-mode"] = "strict";
  if (config.dns?.enable !== false && config.dns) {
    const policy = { ...config.dns["nameserver-policy"] };
    for (const [file, group] of [
      ["meta-upstream", sensitive],
      ["sensitive-domains", sensitive],
      ["gpt-proxy", gpt],
      ["niconico-jp", japan],
    ]) {
      const resolver = "https://1.1.1.1/dns-query#" + group;
      policy["rule-set:" + providerName(file)] = resolver;
      for (const rule of sources.find(source => source.file === file).payload) {
        const [kind, host] = rule.split(",");
        if (kind === "DOMAIN") policy[host] = resolver;
        if (kind === "DOMAIN-SUFFIX") policy["+." + host] = resolver;
      }
    }
    config.dns["nameserver-policy"] = policy;
  }
  return config;
}

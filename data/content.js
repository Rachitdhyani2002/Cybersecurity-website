export const categories = [
  {
    "slug": "networking",
    "number": "01",
    "title": "Networking Fundamentals",
    "description": "Learn how devices communicate, how the internet moves data, and where security controls fit.",
    "level": "Beginner",
    "topics": [
      "Network",
      "IP",
      "TCP",
      "UDP",
      "DNS",
      "DHCP",
      "HTTP",
      "HTTPS",
      "ports",
      "routing",
      "subnetting",
      "firewalls"
    ]
  },
  {
    "slug": "linux",
    "number": "02",
    "title": "Linux & Operating Systems",
    "description": "Understand operating systems, commands, permissions, processes and system administration.",
    "level": "Beginner",
    "topics": [
      "Linux",
      "Windows",
      "shell",
      "users",
      "groups",
      "permissions",
      "processes",
      "services",
      "Active Directory"
    ]
  },
  {
    "slug": "cryptography",
    "number": "03",
    "title": "Cryptography",
    "description": "Understand how information is protected using encryption, hashes, keys and signatures.",
    "level": "Beginner",
    "topics": [
      "Encryption",
      "hashing",
      "AES",
      "RSA",
      "TLS",
      "certificates",
      "digital signatures",
      "key management"
    ]
  },
  {
    "slug": "web-security",
    "number": "04",
    "title": "Web Application Security",
    "description": "Learn how web apps fail, how vulnerabilities are tested, and how developers fix them.",
    "level": "Intermediate",
    "topics": [
      "HTTP",
      "cookies",
      "sessions",
      "XSS",
      "SQL injection",
      "CSRF",
      "SSRF",
      "IDOR",
      "API security"
    ]
  },
  {
    "slug": "pentesting",
    "number": "05",
    "title": "Ethical Hacking & Penetration Testing",
    "description": "Understand the authorized testing lifecycle and how findings become actionable reports.",
    "level": "Intermediate",
    "topics": [
      "Scope",
      "reconnaissance",
      "scanning",
      "enumeration",
      "validation",
      "exploitation",
      "reporting",
      "Burp Suite",
      "Nmap"
    ]
  },
  {
    "slug": "iam",
    "number": "06",
    "title": "Identity & Access Management",
    "description": "Learn how organizations manage identities, authentication, authorization and privileged access.",
    "level": "Beginner",
    "topics": [
      "IAM",
      "PAM",
      "MFA",
      "SSO",
      "RBAC",
      "ABAC",
      "least privilege",
      "service accounts",
      "secrets"
    ]
  },
  {
    "slug": "soc",
    "number": "07",
    "title": "SOC & SIEM",
    "description": "Learn how security teams monitor systems, investigate alerts and respond to incidents.",
    "level": "Intermediate",
    "topics": [
      "SOC",
      "SIEM",
      "logs",
      "events",
      "alerts",
      "correlation",
      "Splunk",
      "Sentinel",
      "incident response"
    ]
  },
  {
    "slug": "cloud",
    "number": "08",
    "title": "Cloud Security",
    "description": "Understand cloud shared responsibility, identity, storage, networking and workload protection.",
    "level": "Intermediate",
    "topics": [
      "AWS",
      "Azure",
      "IAM policies",
      "storage",
      "security groups",
      "containers",
      "Kubernetes"
    ]
  },
  {
    "slug": "ai-security",
    "number": "09",
    "title": "AI & Cybersecurity",
    "description": "Explore machine learning, LLMs, AI-enabled defense and risks in AI applications.",
    "level": "Intermediate",
    "topics": [
      "ML",
      "NLP",
      "embeddings",
      "vectorization",
      "LLM",
      "prompt injection",
      "RAG",
      "model security"
    ]
  },
  {
    "slug": "malware",
    "number": "10",
    "title": "Malware Analysis",
    "description": "Learn malware families, indicators and safe analysis workflows in isolated environments.",
    "level": "Advanced",
    "topics": [
      "Virus",
      "worm",
      "trojan",
      "ransomware",
      "static analysis",
      "dynamic analysis",
      "sandbox",
      "YARA"
    ]
  },
  {
    "slug": "forensics",
    "number": "11",
    "title": "Digital Forensics",
    "description": "Understand how digital evidence is acquired, preserved, examined and reported.",
    "level": "Advanced",
    "topics": [
      "Evidence",
      "chain of custody",
      "disk forensics",
      "memory forensics",
      "timelines",
      "logs"
    ]
  },
  {
    "slug": "threat-intel",
    "number": "12",
    "title": "Threat Intelligence",
    "description": "Turn threat data into context that helps defenders anticipate and investigate attacks.",
    "level": "Intermediate",
    "topics": [
      "IOC",
      "TTP",
      "MITRE ATT&CK",
      "threat actors",
      "OSINT",
      "threat hunting",
      "STIX",
      "TAXII"
    ]
  },
  {
    "slug": "grc",
    "number": "13",
    "title": "Governance, Risk & Compliance",
    "description": "Learn how organizations define security requirements, assess risk and demonstrate compliance.",
    "level": "Beginner",
    "topics": [
      "Risk",
      "controls",
      "policies",
      "ISO 27001",
      "NIST CSF",
      "audits",
      "compliance",
      "business continuity"
    ]
  },
  {
    "slug": "defense",
    "number": "14",
    "title": "Network & Endpoint Defense",
    "description": "Understand the tools and practices used to protect endpoints, networks and infrastructure.",
    "level": "Intermediate",
    "topics": [
      "Firewall",
      "IDS",
      "IPS",
      "EDR",
      "XDR",
      "VPN",
      "segmentation",
      "hardening",
      "patching"
    ]
  },
  {
    "slug": "career",
    "number": "15",
    "title": "Security Operations & Career Skills",
    "description": "Build practical troubleshooting, communication and interview skills for entry-level IT and security roles.",
    "level": "Beginner",
    "topics": [
      "Help desk",
      "monitoring",
      "troubleshooting",
      "ticketing",
      "vulnerability management",
      "interviews"
    ]
  }
];

export const lessons = [
  {
    "slug": "how-dns-works",
    "category": "networking",
    "title": "How DNS Works",
    "subtitle": "Follow a website name as it becomes an IP address.",
    "level": "Beginner",
    "minutes": 12,
    "intro": "DNS (Domain Name System) is the naming system that helps computers find services using human-friendly names. It translates a domain such as example.com into records that network clients can use, often an IP address.",
    "analogy": "Think of your phone contacts. You remember a person's name, while your phone looks up the number. DNS plays a similar directory role for domain names and network records.",
    "sections": [
      [
        "What happens when you visit a website",
        [
          "You enter a domain name in your browser.",
          "Your device checks available local information, such as its DNS cache and configured resolver.",
          "If it needs an answer, a recursive resolver finds the relevant DNS record, using DNS hierarchy and caches.",
          "The resolver returns an answer, such as an IPv4 address (A record) or IPv6 address (AAAA record).",
          "Your browser can then attempt to connect to the destination server."
        ]
      ],
      [
        "Important DNS components",
        [
          "Stub resolver: the client-side component that asks a DNS resolver for an answer.",
          "Recursive resolver: performs the lookup work on behalf of the client and caches responses.",
          "Root name servers: direct resolvers toward the correct top-level domain servers.",
          "TLD name servers: provide referrals for domains under a top-level domain such as .com.",
          "Authoritative name servers: publish the records for a domain."
        ]
      ],
      [
        "Common DNS record types",
        [
          "A: maps a name to an IPv4 address.",
          "AAAA: maps a name to an IPv6 address.",
          "CNAME: makes one name an alias of another name.",
          "MX: identifies mail servers for a domain.",
          "TXT: stores text data often used for domain verification and email security policies.",
          "NS: identifies authoritative name servers."
        ]
      ],
      [
        "Security relevance",
        [
          "DNS spoofing or cache poisoning can misdirect users if a resolver accepts false information.",
          "DNS tunneling can hide data transfer inside DNS queries and responses.",
          "Defenders analyze DNS logs to spot unusual domains, high query volumes and suspicious patterns.",
          "Protective DNS services can block known malicious domains."
        ]
      ]
    ],
    "example": "A company employee types portal.company.example. The laptop asks its configured resolver. The resolver returns the portal's IP address. The browser then connects to that address. If a malicious DNS response redirects the name to an attacker-controlled server, the employee could be sent to a fake portal.",
    "practical": [
      [
        "Check a DNS answer on Windows",
        "nslookup example.com"
      ],
      [
        "Check a DNS answer on Linux or macOS",
        "dig example.com"
      ],
      [
        "Ask for a specific record type",
        "nslookup -type=MX example.com"
      ]
    ],
    "questions": [
      [
        "What is DNS?",
        "DNS is a distributed naming system that helps translate domain names into records such as IP addresses."
      ],
      [
        "What is the difference between a recursive and authoritative DNS server?",
        "A recursive resolver finds answers for clients, while an authoritative server publishes the official records for a domain."
      ],
      [
        "What does an A record contain?",
        "An IPv4 address associated with a DNS name."
      ]
    ],
    "quiz": {
      "question": "Which DNS record maps a hostname to an IPv4 address?",
      "options": [
        "AAAA",
        "A",
        "MX",
        "CNAME"
      ],
      "answer": 1,
      "explanation": "An A record contains an IPv4 address. AAAA is used for IPv6."
    }
  },
  {
    "slug": "ip-addresses-explained",
    "category": "networking",
    "title": "IP Addresses Explained",
    "subtitle": "How devices are identified on an IP network.",
    "level": "Beginner",
    "minutes": 10,
    "intro": "An IP address is a logical address used to identify an interface on an IP network and help route packets between networks. It is not the same thing as a person's identity or a device's permanent hardware identity.",
    "analogy": "Think of a postal address. It helps the delivery system move a package toward the right destination. An IP address helps networks deliver packets toward the right interface.",
    "sections": [
      [
        "IPv4 and IPv6",
        [
          "IPv4 uses 32 bits and is commonly written as four decimal numbers, such as 192.0.2.10.",
          "IPv6 uses 128 bits and is written in hexadecimal groups, allowing a vastly larger address space.",
          "IPv4 and IPv6 can coexist in dual-stack networks."
        ]
      ],
      [
        "Private and public addresses",
        [
          "Public IP addresses are globally routable on the public internet, subject to routing and filtering.",
          "Private IPv4 ranges are used inside networks and are not routed across the public internet by default.",
          "NAT commonly allows multiple private devices to share a public IPv4 address."
        ]
      ],
      [
        "Why security teams care",
        [
          "IP addresses appear in firewall rules, network logs, alerts and incident timelines.",
          "An IP address alone does not prove who used a device; NAT, VPNs, proxies and shared networks complicate attribution.",
          "Defenders use context such as timestamps, ports, identity logs and endpoint telemetry."
        ]
      ]
    ],
    "example": "Your laptop may use a private address such as 192.168.1.25 on home Wi-Fi. Your router may translate outbound connections so websites see the public IP address assigned to your internet connection.",
    "practical": [
      [
        "Show network configuration on Windows",
        "ipconfig"
      ],
      [
        "Show network configuration on Linux",
        "ip addr"
      ],
      [
        "Test reachability to a host",
        "ping example.com"
      ]
    ],
    "questions": [
      [
        "What is an IP address?",
        "A logical network-layer address used to identify an interface and route IP packets."
      ],
      [
        "What is NAT?",
        "Network Address Translation changes address information in packet headers, commonly allowing private devices to share a public IPv4 address."
      ],
      [
        "Does an IP address identify a person?",
        "No. It is network evidence that needs context and may represent a shared, translated or relayed connection."
      ]
    ],
    "quiz": {
      "question": "Which statement about a private IPv4 address is correct?",
      "options": [
        "It is always assigned permanently",
        "It is not globally routable on the public internet by default",
        "It uniquely identifies a person",
        "It is the same as a MAC address"
      ],
      "answer": 1,
      "explanation": "Private IPv4 addresses are intended for internal networks and are not publicly routed by default."
    }
  },
  {
    "slug": "tcp-vs-udp",
    "category": "networking",
    "title": "TCP vs UDP",
    "subtitle": "Two transport protocols, different trade-offs.",
    "level": "Beginner",
    "minutes": 11,
    "intro": "TCP and UDP are transport-layer protocols. Applications use them to move data between processes on networked devices, but they provide different delivery behavior.",
    "analogy": "TCP is like sending a tracked parcel where delivery and order matter. UDP is more like sending quick postcards: less overhead, but the sender does not get TCP-style delivery guarantees.",
    "sections": [
      [
        "TCP",
        [
          "TCP establishes a connection before application data is exchanged.",
          "It provides reliable, ordered byte-stream delivery using acknowledgements and retransmissions.",
          "It uses flow control and congestion control to adapt to receiver and network conditions.",
          "Commonly used by web traffic, email and file transfer protocols."
        ]
      ],
      [
        "UDP",
        [
          "UDP sends independent datagrams without establishing a TCP connection.",
          "It has lower protocol overhead and does not provide TCP-style reliability or ordering guarantees.",
          "Applications can add their own reliability where needed.",
          "Commonly used by DNS queries, voice/video, streaming and some real-time applications."
        ]
      ],
      [
        "Security implications",
        [
          "Firewalls and monitoring tools often use protocol and port information as part of traffic policy.",
          "UDP is not inherently insecure, and TCP is not inherently secure; security depends on the application and protections such as TLS.",
          "Unexpected traffic patterns can be useful signals during network investigations."
        ]
      ]
    ],
    "example": "A file download generally benefits from reliable ordered delivery, so TCP is a natural fit. A real-time voice application may prefer low delay and tolerate some packet loss, so UDP can be useful.",
    "practical": [
      [
        "Show listening TCP and UDP ports on Windows",
        "netstat -ano"
      ],
      [
        "Show sockets on Linux",
        "ss -tuln"
      ],
      [
        "Look up a service name and its common port",
        "getent services https"
      ]
    ],
    "questions": [
      [
        "Does UDP guarantee delivery?",
        "No. UDP itself does not guarantee delivery, ordering or retransmission."
      ],
      [
        "Why might a real-time application use UDP?",
        "It may prioritize low latency and handle loss at the application layer."
      ],
      [
        "Does TCP encrypt data?",
        "No. TCP provides transport behavior, not encryption. TLS is commonly used to protect application data."
      ]
    ],
    "quiz": {
      "question": "Which protocol provides reliable, ordered byte-stream delivery?",
      "options": [
        "UDP",
        "TCP",
        "ARP",
        "ICMP"
      ],
      "answer": 1,
      "explanation": "TCP provides reliable, ordered byte-stream delivery."
    }
  },
  {
    "slug": "linux-file-permissions",
    "category": "linux",
    "title": "Linux File Permissions",
    "subtitle": "Understand read, write and execute permissions.",
    "level": "Beginner",
    "minutes": 14,
    "intro": "Linux permissions control which users can read, modify or execute files and directories. Correct permissions are a core security control because they limit accidental changes and unauthorized access.",
    "analogy": "Imagine a shared office. Some people may view a document, some may edit it, and only selected people may approve or run a process. Linux permissions express similar boundaries.",
    "sections": [
      [
        "The three permission classes",
        [
          "User (u): the file owner.",
          "Group (g): users who belong to the file's group.",
          "Others (o): everyone else."
        ]
      ],
      [
        "The three basic permissions",
        [
          "Read (r): view file contents; for directories, list entries.",
          "Write (w): modify a file; for directories, create or remove entries, subject to other controls.",
          "Execute (x): run a file; for directories, traverse or access entries when permitted."
        ]
      ],
      [
        "Reading a permission string",
        [
          "In -rwxr-x---, the first character indicates a regular file.",
          "The next three characters (rwx) are owner permissions.",
          "The next three (r-x) are group permissions.",
          "The final three (---) are permissions for others."
        ]
      ],
      [
        "Least privilege",
        [
          "Grant only the permissions required for the task.",
          "Avoid making sensitive files world-writable.",
          "Review ownership and permissions on scripts, keys, configuration files and service data.",
          "Remember that ACLs, capabilities and other controls can add complexity beyond basic mode bits."
        ]
      ]
    ],
    "example": "A deployment script should be editable by the release owner, executable by the intended deployment group, and inaccessible to unrelated users. Giving everyone write permission could allow an unauthorized user to change what the script runs.",
    "practical": [
      [
        "View file permissions",
        "ls -l filename"
      ],
      [
        "Set owner read/write and group read-only",
        "chmod 640 filename"
      ],
      [
        "Change file owner and group (requires suitable privileges)",
        "sudo chown user:group filename"
      ]
    ],
    "questions": [
      [
        "What does chmod 640 mean?",
        "Owner gets read/write, group gets read, and others get no permissions."
      ],
      [
        "What is the difference between file and directory execute permission?",
        "For a file it allows execution; for a directory it allows traversal/search."
      ],
      [
        "What is least privilege?",
        "Giving a user or process only the access needed to perform its legitimate task."
      ]
    ],
    "quiz": {
      "question": "In chmod 640, what permissions does the group receive?",
      "options": [
        "Read and write",
        "Read only",
        "Execute only",
        "No permissions"
      ],
      "answer": 1,
      "explanation": "The middle digit is 4, which means read only."
    }
  },
  {
    "slug": "authentication-vs-authorization",
    "category": "iam",
    "title": "Authentication vs Authorization",
    "subtitle": "Proving who you are versus deciding what you can do.",
    "level": "Beginner",
    "minutes": 8,
    "intro": "Authentication verifies an identity claim. Authorization decides what an authenticated identity is allowed to access or do. They are related but solve different problems.",
    "analogy": "At an office reception, showing your ID proves who you are (authentication). Your access badge allowing you into only certain rooms is authorization.",
    "sections": [
      [
        "Authentication",
        [
          "Answers: Who are you?",
          "Can use passwords, passkeys, certificates, biometrics or multi-factor combinations.",
          "A successful login establishes an authenticated session or token."
        ]
      ],
      [
        "Authorization",
        [
          "Answers: What are you allowed to do?",
          "Uses policies, roles, attributes, resource ownership and context.",
          "Should be checked on every sensitive operation, not only when a user logs in."
        ]
      ],
      [
        "Common failure patterns",
        [
          "Broken access control occurs when an application fails to enforce authorization correctly.",
          "Overly broad roles violate least privilege.",
          "A valid login does not mean a user should have administrator access.",
          "Session theft can let an attacker act through an already authenticated session."
        ]
      ]
    ],
    "example": "A support employee signs into a ticketing system using MFA. Authentication succeeds. The application then checks their role: they may view assigned tickets but cannot export payroll data. That second check is authorization.",
    "practical": [
      [
        "Think through an access decision",
        "Identity: support-agent → Resource: assigned-ticket → Action: read → Policy: allow"
      ],
      [
        "Example least-privilege role",
        "Role: helpdesk-reader; Permissions: view assigned tickets, add internal notes; No permission: manage users or export all records"
      ]
    ],
    "questions": [
      [
        "What is authentication?",
        "The process of verifying an identity claim."
      ],
      [
        "What is authorization?",
        "The process of deciding whether an identity can perform an action on a resource."
      ],
      [
        "Can an authenticated user still be denied access?",
        "Yes. Authentication does not automatically grant authorization."
      ]
    ],
    "quiz": {
      "question": "A user logs in successfully but cannot open the payroll page. Which control is deciding this?",
      "options": [
        "Authentication",
        "Authorization",
        "DNS",
        "Encryption"
      ],
      "answer": 1,
      "explanation": "Authorization determines whether the authenticated user has permission to access the payroll page."
    }
  },
  {
    "slug": "what-is-a-siem",
    "category": "soc",
    "title": "What Is a SIEM?",
    "subtitle": "How security logs become searchable events and alerts.",
    "level": "Beginner",
    "minutes": 10,
    "intro": "A Security Information and Event Management (SIEM) platform collects and analyzes security-relevant data from systems, applications, network devices and security tools. It helps analysts investigate activity and detect patterns that may indicate a threat.",
    "analogy": "Imagine a control room receiving reports from cameras, door sensors and alarms across a building. A SIEM brings many digital security records into one place so analysts can search and correlate them.",
    "sections": [
      [
        "A simplified SIEM workflow",
        [
          "Collect: ingest logs from endpoints, servers, identity providers, firewalls and applications.",
          "Parse and normalize: make different log formats easier to compare.",
          "Enrich: add context such as asset criticality, user information or threat intelligence.",
          "Correlate and detect: apply rules, analytics or detections to identify suspicious patterns.",
          "Investigate and respond: analysts validate alerts, gather evidence and follow response procedures."
        ]
      ],
      [
        "What is a log?",
        [
          "A log is a recorded event produced by a system or application.",
          "Examples include a successful login, failed login, process start, firewall block or file change.",
          "A single event rarely tells the whole story; time, source, user and device context matter."
        ]
      ],
      [
        "Common SIEM challenges",
        [
          "Noisy alerts can overwhelm analysts.",
          "Poor time synchronization can make event timelines misleading.",
          "Missing log sources create blind spots.",
          "Detection rules need tuning and regular validation."
        ]
      ]
    ],
    "example": "A user has many failed logins, then a successful login from an unusual location, followed by access to sensitive files. A SIEM can correlate these events to raise an alert for analyst investigation. The alert is a lead, not proof of compromise.",
    "practical": [
      [
        "Example search idea (SPL-style pseudocode)",
        "index=auth_logs user=\"alex\" action=\"failed\" | stats count by src_ip"
      ],
      [
        "Questions to ask during triage",
        "Which account? Which device? What time? Was MFA used? What happened before and after? Is the activity expected?"
      ]
    ],
    "questions": [
      [
        "What does SIEM stand for?",
        "Security Information and Event Management."
      ],
      [
        "Does a SIEM automatically prove an attack occurred?",
        "No. It surfaces events and patterns that analysts must validate with context and evidence."
      ],
      [
        "Why normalize logs?",
        "To make fields from different data sources more consistent and easier to search and correlate."
      ]
    ],
    "quiz": {
      "question": "Which step makes different log formats easier to compare?",
      "options": [
        "Normalization",
        "Defragmentation",
        "Encryption",
        "Routing"
      ],
      "answer": 0,
      "explanation": "Normalization maps different source formats into consistent fields."
    }
  },
  {
    "slug": "what-is-encryption",
    "category": "cryptography",
    "title": "What Is Encryption?",
    "subtitle": "How readable information becomes protected ciphertext.",
    "level": "Beginner",
    "minutes": 9,
    "intro": "Encryption transforms readable data (plaintext) into ciphertext using an algorithm and a key. Someone with the appropriate decryption key can transform it back. Encryption helps protect confidentiality, but it does not by itself guarantee that data is authentic or unchanged.",
    "analogy": "Imagine putting a message in a locked box. Anyone may see the box, but only someone with the right key can open and read the message. The lock represents the encryption process and the key controls access.",
    "sections": [
      [
        "Core terms",
        [
          "Plaintext: the original readable information.",
          "Ciphertext: the transformed, unreadable output.",
          "Algorithm: the defined mathematical method used to encrypt or decrypt.",
          "Key: secret or controlled data used by the algorithm."
        ]
      ],
      [
        "Symmetric and asymmetric encryption",
        [
          "Symmetric encryption uses the same secret key (or a directly related key) for encryption and decryption. AES is a widely used example.",
          "Asymmetric cryptography uses a public/private key pair. RSA and elliptic-curve cryptography are examples.",
          "Real systems often combine methods: public-key techniques help establish or protect key material, while symmetric encryption protects bulk data."
        ]
      ],
      [
        "Encryption is not hashing",
        [
          "Encryption is designed to be reversible with the right key.",
          "Cryptographic hashing is designed to produce a fixed-size digest and is not intended to be reversed.",
          "Passwords should generally be stored using dedicated password-hashing schemes with salts and suitable work factors, not reversible encryption."
        ]
      ]
    ],
    "example": "When a browser connects to a correctly configured HTTPS website, TLS helps establish protected communication so network observers cannot simply read the application data in transit. Certificate validation also helps the browser authenticate the server.",
    "practical": [
      [
        "Inspect a site's certificate in your browser",
        "Open a trusted HTTPS site → select the site information icon → inspect connection and certificate details."
      ],
      [
        "Hash a test string on Linux (not encryption)",
        "printf 'hello' | sha256sum"
      ]
    ],
    "questions": [
      [
        "What is ciphertext?",
        "The transformed output produced by encryption."
      ],
      [
        "What is the main difference between encryption and hashing?",
        "Encryption is reversible with the appropriate key; hashing is designed as a one-way digest operation."
      ],
      [
        "Does HTTPS mean a website is trustworthy?",
        "No. HTTPS protects the connection and helps authenticate the domain, but it does not guarantee the site's content or business is trustworthy."
      ]
    ],
    "quiz": {
      "question": "Which statement is correct?",
      "options": [
        "Hashing is normally reversible with a key",
        "Encryption transforms plaintext into ciphertext",
        "HTTPS guarantees a website is honest",
        "A public key must always be secret"
      ],
      "answer": 1,
      "explanation": "Encryption transforms plaintext into ciphertext using an algorithm and key."
    }
  },
  {
    "slug": "sql-injection-basics",
    "category": "web-security",
    "title": "SQL Injection: The Basics",
    "subtitle": "How unsafe database query construction can expose data.",
    "level": "Intermediate",
    "minutes": 13,
    "intro": "SQL injection is a vulnerability where untrusted input is incorporated into a database query in a way that changes the query's intended structure. It can expose, alter or delete data depending on the application's database permissions and design.",
    "analogy": "Imagine a form where a clerk is supposed to treat everything you write as a name. If the clerk instead mistakes part of your text for an instruction, the process can be manipulated. SQL injection is a similar failure to keep data separate from instructions.",
    "sections": [
      [
        "Why it happens",
        [
          "An application builds SQL by concatenating raw user input into a query string.",
          "The database parses the resulting text as SQL syntax, not as safely separated data.",
          "The root problem is mixing untrusted data with executable query structure."
        ]
      ],
      [
        "How to prevent it",
        [
          "Use parameterized queries or prepared statements so values remain data.",
          "Use safe ORM APIs correctly; an ORM does not automatically make every raw query safe.",
          "Validate input according to business rules, but do not rely on validation as the only defense.",
          "Give the application's database account only the permissions it needs.",
          "Avoid exposing detailed database errors to users; log them securely for investigation."
        ]
      ],
      [
        "How security testers approach it",
        [
          "Test only applications you own or have explicit permission to assess.",
          "Use a controlled lab environment and non-destructive test cases.",
          "Document the affected input, evidence, impact and remediation clearly."
        ]
      ]
    ],
    "example": "A login form sends a username to a backend. If the backend pastes that value directly into SQL text, specially crafted input might change the query logic. A parameterized query prevents the input from being interpreted as SQL syntax.",
    "practical": [
      [
        "Safe conceptual example: parameterized query (Python-style)",
        "cursor.execute(\"SELECT * FROM users WHERE username = ?\", (username,))"
      ],
      [
        "Defensive review checklist",
        "Find SQL string concatenation → verify parameter binding → review database account privileges → test in an authorized staging lab."
      ]
    ],
    "questions": [
      [
        "What causes SQL injection?",
        "Unsafe construction of SQL statements that allows untrusted input to alter query structure."
      ],
      [
        "What is the primary defense?",
        "Parameterized queries or prepared statements."
      ],
      [
        "Does input validation alone eliminate SQL injection?",
        "No. The primary defense is keeping data separate from SQL syntax through parameterization."
      ]
    ],
    "quiz": {
      "question": "What is the strongest primary defense against SQL injection?",
      "options": [
        "Hide the login page",
        "Use parameterized queries",
        "Use a longer database name",
        "Disable browser cookies"
      ],
      "answer": 1,
      "explanation": "Parameterized queries keep untrusted values separate from executable SQL structure."
    }
  },
  {
    "slug": "what-is-mfa",
    "category": "iam",
    "title": "What Is Multi-Factor Authentication (MFA)?",
    "subtitle": "Add another independent proof to a login.",
    "level": "Beginner",
    "minutes": 8,
    "intro": "Multi-Factor Authentication requires users to prove their identity using at least two different categories of authentication factor. It reduces the risk that a stolen password alone is enough to access an account.",
    "analogy": "A house may require both a key and a fingerprint to enter. The important idea is that the checks come from different factor categories, not simply two passwords.",
    "sections": [
      [
        "The factor categories",
        [
          "Something you know: a password or PIN.",
          "Something you have: a hardware security key or authenticator device.",
          "Something you are: a biometric characteristic such as a fingerprint."
        ]
      ],
      [
        "MFA methods and strength",
        [
          "Authenticator app codes are better than password-only login, but can still be phished in real time.",
          "Push prompts can be abused through repeated approval requests if users are not protected against prompt fatigue.",
          "FIDO2/passkeys and hardware security keys provide phishing-resistant authentication when correctly deployed."
        ]
      ],
      [
        "Deployment tips",
        [
          "Require MFA for remote access and privileged accounts.",
          "Prefer phishing-resistant methods for high-risk users and administrators.",
          "Provide secure recovery procedures and monitor changes to authentication factors.",
          "Train users never to approve unexpected prompts."
        ]
      ]
    ],
    "example": "A remote employee enters a password and then uses a hardware security key. If an attacker learns the password, the attacker still needs the second factor to complete authentication.",
    "practical": [
      [
        "Review your account security",
        "Check whether your email, cloud and developer accounts support passkeys or security keys; enable the strongest practical option."
      ],
      [
        "SOC investigation clue",
        "Unexpected MFA push requests may indicate password compromise or attempted account takeover. Validate with sign-in logs."
      ]
    ],
    "questions": [
      [
        "What does MFA mean?",
        "Multi-Factor Authentication: using at least two different categories of authentication factor."
      ],
      [
        "Are two passwords MFA?",
        "No. Both are knowledge factors, so they are not two different factor categories."
      ],
      [
        "What is phishing-resistant MFA?",
        "Authentication designed to resist credential phishing, commonly using FIDO2/WebAuthn security keys or passkeys."
      ]
    ],
    "quiz": {
      "question": "Which combination uses two different factor categories?",
      "options": [
        "Password + PIN",
        "Password + hardware security key",
        "Two passwords",
        "Two security questions"
      ],
      "answer": 1,
      "explanation": "A password is something you know; a hardware security key is something you have."
    }
  },
  {
    "slug": "what-is-a-firewall",
    "category": "defense",
    "title": "What Is a Firewall?",
    "subtitle": "Control network traffic using security rules.",
    "level": "Beginner",
    "minutes": 9,
    "intro": "A firewall enforces a traffic policy between networks or systems. Depending on its type and configuration, it can allow, block or inspect traffic based on attributes such as addresses, ports, protocols, connection state or application context.",
    "analogy": "Think of a building's security checkpoint. The guard checks whether a person is allowed through a particular entrance based on rules. A firewall applies network traffic rules at a boundary or on a host.",
    "sections": [
      [
        "Common firewall types",
        [
          "Network firewalls protect traffic between network segments or at an internet boundary.",
          "Host-based firewalls run on individual endpoints or servers.",
          "Next-generation firewalls may include application awareness, intrusion prevention and other inspection capabilities."
        ]
      ],
      [
        "How rules work",
        [
          "A rule may match source and destination addresses, protocol, port and connection state.",
          "Rule order and default policy matter; an overly broad allow rule can undermine protection.",
          "A default-deny approach blocks traffic unless it is explicitly permitted, where operationally appropriate."
        ]
      ],
      [
        "Operational best practices",
        [
          "Document why each rule exists and who owns it.",
          "Review and remove stale or overly broad rules.",
          "Log useful events without creating unmanageable noise.",
          "Test changes and maintain a rollback plan."
        ]
      ]
    ],
    "example": "A company may allow employee devices to reach approved web services while blocking unsolicited inbound connections to internal workstations. A separate rule may allow administrators to manage servers only from a controlled management network.",
    "practical": [
      [
        "List Windows firewall profiles",
        "Get-NetFirewallProfile"
      ],
      [
        "List Linux listening ports (not firewall rules)",
        "ss -tuln"
      ],
      [
        "Review the principle",
        "Allow only required traffic; deny unnecessary access; log and review important decisions."
      ]
    ],
    "questions": [
      [
        "What does a firewall do?",
        "It enforces a policy controlling network traffic."
      ],
      [
        "What is default deny?",
        "Traffic is blocked unless a rule explicitly allows it."
      ],
      [
        "Does a firewall replace endpoint security?",
        "No. It is one layer in a defense-in-depth strategy."
      ]
    ],
    "quiz": {
      "question": "What does a default-deny firewall policy mean?",
      "options": [
        "Allow all traffic",
        "Block traffic unless explicitly allowed",
        "Block only UDP",
        "Allow traffic from every internal device"
      ],
      "answer": 1,
      "explanation": "Default deny blocks traffic unless a rule explicitly permits it."
    }
  },
  {
    "slug": "ai-vectorization-basics",
    "category": "ai-security",
    "title": "Vectorization: Turning Text into Numbers",
    "subtitle": "How machine learning systems represent words and documents numerically.",
    "level": "Beginner",
    "minutes": 12,
    "intro": "Machine learning models work with numerical data. Vectorization converts text into a numerical representation so algorithms can compare, classify or process language. Different methods preserve different kinds of information.",
    "analogy": "Imagine turning each book into a set of measurable features so a library computer can compare books. A vector is a list of numbers representing selected properties of a piece of text.",
    "sections": [
      [
        "A simple bag-of-words idea",
        [
          "Choose a vocabulary from the training text.",
          "Give each vocabulary word a position in a vector.",
          "Count how often each word appears in a document.",
          "The result is a numerical vector, often sparse because most vocabulary words do not appear in each document."
        ]
      ],
      [
        "TF-IDF",
        [
          "Term Frequency measures how often a term appears in a document.",
          "Inverse Document Frequency reduces the weight of terms that appear in many documents.",
          "TF-IDF can make distinctive words more influential in document comparison or classification.",
          "It does not understand meaning the way a modern language model can."
        ]
      ],
      [
        "Embeddings",
        [
          "Embedding models map text into dense numerical vectors.",
          "Texts with related meaning may be close in the embedding space, depending on the model and training.",
          "Embeddings are commonly used for semantic search, clustering and retrieval-augmented generation.",
          "Vector similarity is a useful signal, not proof that two texts mean exactly the same thing."
        ]
      ],
      [
        "Cybersecurity use cases",
        [
          "Classify support tickets or phishing reports.",
          "Search incident notes using semantic similarity.",
          "Group similar alerts or threat reports for analyst review.",
          "Retrieve relevant security documentation for an assistant."
        ]
      ]
    ],
    "example": "A basic spam classifier may convert email text into TF-IDF vectors and learn which word patterns correlate with spam. A semantic search system may instead use embeddings to find a security article about account takeover even when the user's query uses different wording.",
    "practical": [
      [
        "Tiny TF-IDF example (Python)",
        "from sklearn.feature_extraction.text import TfidfVectorizer\\ntexts = [\"failed login from new IP\", \"successful login from office\"]\\nvectorizer = TfidfVectorizer()\\nX = vectorizer.fit_transform(texts)\\nprint(vectorizer.get_feature_names_out())\\nprint(X.toarray())"
      ],
      [
        "Think about the output",
        "Each row represents one text. Each column represents a vocabulary term. The cell contains that term's TF-IDF weight for that text."
      ]
    ],
    "questions": [
      [
        "Why does text need vectorization for many ML algorithms?",
        "Many algorithms operate on numerical features, so text must be represented numerically."
      ],
      [
        "What is the difference between TF-IDF and embeddings?",
        "TF-IDF is a sparse, vocabulary-based weighting method; embeddings are dense learned representations that can capture semantic relationships."
      ],
      [
        "Where are embeddings used in security?",
        "Semantic search across incident reports, documentation, alerts and threat intelligence."
      ]
    ],
    "quiz": {
      "question": "Which representation is commonly used for semantic similarity search?",
      "options": [
        "Plain HTML tags",
        "Dense text embeddings",
        "A file extension",
        "A MAC address"
      ],
      "answer": 1,
      "explanation": "Embeddings represent text as dense vectors that can support semantic similarity search."
    }
  },
  {
    "slug": "what-is-phishing",
    "category": "threat-intel",
    "title": "What Is Phishing?",
    "subtitle": "Recognize deceptive messages designed to manipulate people.",
    "level": "Beginner",
    "minutes": 9,
    "intro": "Phishing is a social engineering technique in which an attacker impersonates a trusted person or organization to trick someone into revealing information, opening a malicious attachment, approving an action or visiting a fraudulent site.",
    "analogy": "A stranger wears a delivery uniform and asks you to hand over your house key. The uniform is a trust signal being abused. Phishing messages do something similar using familiar brands, urgency and believable stories.",
    "sections": [
      [
        "Common warning signs",
        [
          "Unexpected urgency or pressure to act immediately.",
          "A sender address or domain that does not match the claimed organization.",
          "Unexpected attachments or links, especially when the message asks you to sign in.",
          "Requests for passwords, MFA codes, payment or sensitive information.",
          "A message that is unusual for the sender or the normal business process."
        ]
      ],
      [
        "Types of phishing",
        [
          "Bulk phishing targets many people with similar messages.",
          "Spear phishing is tailored to a particular person or organization.",
          "Business email compromise uses impersonation or compromised accounts to influence payments or sensitive actions.",
          "Smishing and vishing use SMS and voice channels."
        ]
      ],
      [
        "Defensive response",
        [
          "Do not click or reply to suspicious messages.",
          "Report the message using your organization's process.",
          "Verify unusual requests through a separate trusted channel.",
          "If credentials were entered, report immediately and follow account recovery procedures.",
          "Security teams preserve headers, URLs and relevant telemetry for investigation."
        ]
      ]
    ],
    "example": "An employee receives an email that appears to come from IT support, claiming their mailbox will be disabled unless they sign in. The link leads to a lookalike page. The attacker hopes to capture the employee's password and possibly their MFA session.",
    "practical": [
      [
        "Safe inspection checklist",
        "Check the full sender address, inspect the actual link destination without opening it, look for unexpected urgency, and verify through a known contact method."
      ],
      [
        "Incident report essentials",
        "Who received it? When? Was the link opened? Were credentials entered? Was an attachment run? Preserve the original message for the security team."
      ]
    ],
    "questions": [
      [
        "What is phishing?",
        "A social engineering attack that impersonates a trusted source to manipulate a target."
      ],
      [
        "What is spear phishing?",
        "A targeted phishing attempt tailored to a specific person or organization."
      ],
      [
        "What should you do after entering credentials on a suspicious page?",
        "Report it immediately, use the organization's account recovery process and follow security-team instructions to reset credentials and review sessions."
      ]
    ],
    "quiz": {
      "question": "What is the safest way to verify an urgent payment request?",
      "options": [
        "Reply to the email",
        "Use a separate known trusted contact channel",
        "Click the email's link",
        "Forward it to a personal account"
      ],
      "answer": 1,
      "explanation": "Verify unusual requests through a separate, independently trusted channel."
    }
  },
  {
    "slug": "incident-response-basics",
    "category": "career",
    "title": "Incident Response: The Basics",
    "subtitle": "A structured way to handle suspected security incidents.",
    "level": "Beginner",
    "minutes": 11,
    "intro": "Incident response is the organized process an organization uses to prepare for, detect, analyze, contain, eradicate and recover from security incidents, while learning from what happened.",
    "analogy": "When a building's fire alarm sounds, responders do not randomly run around. They follow a practiced plan: assess, protect people, contain the danger, restore safety and review the response.",
    "sections": [
      [
        "A common response lifecycle",
        [
          "Preparation: define roles, tools, communication paths and playbooks before an incident.",
          "Detection and analysis: identify suspicious activity, validate evidence and determine scope.",
          "Containment: limit impact while preserving evidence and business operations where possible.",
          "Eradication: remove the root cause, such as malicious persistence or compromised access.",
          "Recovery: restore systems safely and monitor for recurrence.",
          "Lessons learned: document what happened and improve controls and playbooks."
        ]
      ],
      [
        "What an analyst should capture",
        [
          "Accurate timestamps and time zones.",
          "Affected users, hosts, applications and IP addresses.",
          "Alert details, relevant logs and observed indicators.",
          "Actions already taken and who approved them.",
          "Business impact, scope, uncertainty and next steps."
        ]
      ],
      [
        "Good analyst habits",
        [
          "Do not assume an alert is a confirmed incident.",
          "Follow the organization's escalation process.",
          "Preserve evidence and document actions as they happen.",
          "Avoid destructive changes before coordinating with incident responders."
        ]
      ]
    ],
    "example": "An endpoint alert reports suspicious behavior. The analyst checks the host, user, process details and related identity/network events. If the activity is credible, they escalate according to the playbook and coordinate containment with the response team.",
    "practical": [
      [
        "Triage note template",
        "Time and timezone:\\nAlert/source:\\nAffected user/device:\\nObserved behavior:\\nEvidence checked:\\nImpact and scope:\\nActions taken:\\nEscalation/owner:\\nNext step:"
      ],
      [
        "Practice question",
        "What evidence would you collect before deciding whether an endpoint alert is a true positive?"
      ]
    ],
    "questions": [
      [
        "What is containment?",
        "Actions that limit the spread or impact of an incident."
      ],
      [
        "Why document timestamps and actions?",
        "They support accurate timelines, coordination, auditability and later investigation."
      ],
      [
        "Should every alert be treated as a confirmed breach?",
        "No. Alerts need validation and context."
      ]
    ],
    "quiz": {
      "question": "Which phase focuses on limiting the impact of an incident?",
      "options": [
        "Preparation",
        "Containment",
        "Lessons learned",
        "Recovery"
      ],
      "answer": 1,
      "explanation": "Containment limits the spread or impact while response teams investigate and plan remediation."
    }
  },
  {
    "slug": "pentesting-introduction",
    "category": "pentesting",
    "title": "Ethical Hacking & Penetration Testing: An Introduction",
    "subtitle": "A beginner-friendly introduction to the domain.",
    "level": "Intermediate",
    "minutes": 8,
    "intro": "Understand the authorized testing lifecycle and how findings become actionable reports. This lesson introduces the main ideas, vocabulary and safe ways to keep learning.",
    "analogy": "Think of this domain as a toolkit. Each tool solves a particular problem, and understanding when and why to use it is more important than memorizing names.",
    "sections": [
      [
        "Core ideas",
        [
          "Start by understanding the purpose of ethical hacking & penetration testing and the problems it is designed to solve.",
          "Learn the core terminology before jumping into tools or advanced techniques.",
          "Understand how this domain connects to people, processes, technology and risk."
        ]
      ],
      [
        "Real-world practice",
        [
          "Use a legal lab, your own systems or an environment where you have explicit permission.",
          "Record what you observe and explain why it matters.",
          "Prefer small, repeatable exercises over copying commands without understanding them."
        ]
      ],
      [
        "Security perspective",
        [
          "Identify common failure modes and the controls that reduce risk.",
          "Understand what useful evidence looks like when something goes wrong.",
          "Document assumptions, limitations and recommended next steps."
        ]
      ]
    ],
    "example": "A security team uses ethical hacking & penetration testing as part of a wider defense program. The value comes from combining technical controls with clear ownership, monitoring and repeatable procedures.",
    "practical": [
      [
        "Create a learning note",
        "Write down the goal, key terms, one real-world example, one risk and one defensive control."
      ],
      [
        "Build a safe practice habit",
        "Use a lab or test environment, record the result and explain what the result does and does not prove."
      ]
    ],
    "questions": [
      [
        "Why is this domain important?",
        "It helps organizations reduce a particular class of technology or operational risk."
      ],
      [
        "What is a good way to practice?",
        "Use authorized labs, document observations and connect each technique to a defensive purpose."
      ],
      [
        "Why does context matter?",
        "The same tool or event can mean different things depending on the environment, permissions and business purpose."
      ]
    ],
    "quiz": {
      "question": "What is the best starting point when learning ethical hacking & penetration testing?",
      "options": [
        "Memorize tool commands without context",
        "Understand the problem, core concepts and safe practice boundaries",
        "Run tests against random public systems",
        "Skip fundamentals"
      ],
      "answer": 1,
      "explanation": "Understanding the problem and fundamentals gives tools and techniques meaningful context."
    }
  },
  {
    "slug": "cloud-introduction",
    "category": "cloud",
    "title": "Cloud Security: An Introduction",
    "subtitle": "A beginner-friendly introduction to the domain.",
    "level": "Intermediate",
    "minutes": 8,
    "intro": "Understand cloud shared responsibility, identity, storage, networking and workload protection. This lesson introduces the main ideas, vocabulary and safe ways to keep learning.",
    "analogy": "Think of this domain as a toolkit. Each tool solves a particular problem, and understanding when and why to use it is more important than memorizing names.",
    "sections": [
      [
        "Core ideas",
        [
          "Start by understanding the purpose of cloud security and the problems it is designed to solve.",
          "Learn the core terminology before jumping into tools or advanced techniques.",
          "Understand how this domain connects to people, processes, technology and risk."
        ]
      ],
      [
        "Real-world practice",
        [
          "Use a legal lab, your own systems or an environment where you have explicit permission.",
          "Record what you observe and explain why it matters.",
          "Prefer small, repeatable exercises over copying commands without understanding them."
        ]
      ],
      [
        "Security perspective",
        [
          "Identify common failure modes and the controls that reduce risk.",
          "Understand what useful evidence looks like when something goes wrong.",
          "Document assumptions, limitations and recommended next steps."
        ]
      ]
    ],
    "example": "A security team uses cloud security as part of a wider defense program. The value comes from combining technical controls with clear ownership, monitoring and repeatable procedures.",
    "practical": [
      [
        "Create a learning note",
        "Write down the goal, key terms, one real-world example, one risk and one defensive control."
      ],
      [
        "Build a safe practice habit",
        "Use a lab or test environment, record the result and explain what the result does and does not prove."
      ]
    ],
    "questions": [
      [
        "Why is this domain important?",
        "It helps organizations reduce a particular class of technology or operational risk."
      ],
      [
        "What is a good way to practice?",
        "Use authorized labs, document observations and connect each technique to a defensive purpose."
      ],
      [
        "Why does context matter?",
        "The same tool or event can mean different things depending on the environment, permissions and business purpose."
      ]
    ],
    "quiz": {
      "question": "What is the best starting point when learning cloud security?",
      "options": [
        "Memorize tool commands without context",
        "Understand the problem, core concepts and safe practice boundaries",
        "Run tests against random public systems",
        "Skip fundamentals"
      ],
      "answer": 1,
      "explanation": "Understanding the problem and fundamentals gives tools and techniques meaningful context."
    }
  },
  {
    "slug": "malware-introduction",
    "category": "malware",
    "title": "Malware Analysis: An Introduction",
    "subtitle": "A beginner-friendly introduction to the domain.",
    "level": "Advanced",
    "minutes": 8,
    "intro": "Learn malware families, indicators and safe analysis workflows in isolated environments. This lesson introduces the main ideas, vocabulary and safe ways to keep learning.",
    "analogy": "Think of this domain as a toolkit. Each tool solves a particular problem, and understanding when and why to use it is more important than memorizing names.",
    "sections": [
      [
        "Core ideas",
        [
          "Start by understanding the purpose of malware analysis and the problems it is designed to solve.",
          "Learn the core terminology before jumping into tools or advanced techniques.",
          "Understand how this domain connects to people, processes, technology and risk."
        ]
      ],
      [
        "Real-world practice",
        [
          "Use a legal lab, your own systems or an environment where you have explicit permission.",
          "Record what you observe and explain why it matters.",
          "Prefer small, repeatable exercises over copying commands without understanding them."
        ]
      ],
      [
        "Security perspective",
        [
          "Identify common failure modes and the controls that reduce risk.",
          "Understand what useful evidence looks like when something goes wrong.",
          "Document assumptions, limitations and recommended next steps."
        ]
      ]
    ],
    "example": "A security team uses malware analysis as part of a wider defense program. The value comes from combining technical controls with clear ownership, monitoring and repeatable procedures.",
    "practical": [
      [
        "Create a learning note",
        "Write down the goal, key terms, one real-world example, one risk and one defensive control."
      ],
      [
        "Build a safe practice habit",
        "Use a lab or test environment, record the result and explain what the result does and does not prove."
      ]
    ],
    "questions": [
      [
        "Why is this domain important?",
        "It helps organizations reduce a particular class of technology or operational risk."
      ],
      [
        "What is a good way to practice?",
        "Use authorized labs, document observations and connect each technique to a defensive purpose."
      ],
      [
        "Why does context matter?",
        "The same tool or event can mean different things depending on the environment, permissions and business purpose."
      ]
    ],
    "quiz": {
      "question": "What is the best starting point when learning malware analysis?",
      "options": [
        "Memorize tool commands without context",
        "Understand the problem, core concepts and safe practice boundaries",
        "Run tests against random public systems",
        "Skip fundamentals"
      ],
      "answer": 1,
      "explanation": "Understanding the problem and fundamentals gives tools and techniques meaningful context."
    }
  },
  {
    "slug": "forensics-introduction",
    "category": "forensics",
    "title": "Digital Forensics: An Introduction",
    "subtitle": "A beginner-friendly introduction to the domain.",
    "level": "Advanced",
    "minutes": 8,
    "intro": "Understand how digital evidence is acquired, preserved, examined and reported. This lesson introduces the main ideas, vocabulary and safe ways to keep learning.",
    "analogy": "Think of this domain as a toolkit. Each tool solves a particular problem, and understanding when and why to use it is more important than memorizing names.",
    "sections": [
      [
        "Core ideas",
        [
          "Start by understanding the purpose of digital forensics and the problems it is designed to solve.",
          "Learn the core terminology before jumping into tools or advanced techniques.",
          "Understand how this domain connects to people, processes, technology and risk."
        ]
      ],
      [
        "Real-world practice",
        [
          "Use a legal lab, your own systems or an environment where you have explicit permission.",
          "Record what you observe and explain why it matters.",
          "Prefer small, repeatable exercises over copying commands without understanding them."
        ]
      ],
      [
        "Security perspective",
        [
          "Identify common failure modes and the controls that reduce risk.",
          "Understand what useful evidence looks like when something goes wrong.",
          "Document assumptions, limitations and recommended next steps."
        ]
      ]
    ],
    "example": "A security team uses digital forensics as part of a wider defense program. The value comes from combining technical controls with clear ownership, monitoring and repeatable procedures.",
    "practical": [
      [
        "Create a learning note",
        "Write down the goal, key terms, one real-world example, one risk and one defensive control."
      ],
      [
        "Build a safe practice habit",
        "Use a lab or test environment, record the result and explain what the result does and does not prove."
      ]
    ],
    "questions": [
      [
        "Why is this domain important?",
        "It helps organizations reduce a particular class of technology or operational risk."
      ],
      [
        "What is a good way to practice?",
        "Use authorized labs, document observations and connect each technique to a defensive purpose."
      ],
      [
        "Why does context matter?",
        "The same tool or event can mean different things depending on the environment, permissions and business purpose."
      ]
    ],
    "quiz": {
      "question": "What is the best starting point when learning digital forensics?",
      "options": [
        "Memorize tool commands without context",
        "Understand the problem, core concepts and safe practice boundaries",
        "Run tests against random public systems",
        "Skip fundamentals"
      ],
      "answer": 1,
      "explanation": "Understanding the problem and fundamentals gives tools and techniques meaningful context."
    }
  },
  {
    "slug": "grc-introduction",
    "category": "grc",
    "title": "Governance, Risk & Compliance: An Introduction",
    "subtitle": "A beginner-friendly introduction to the domain.",
    "level": "Beginner",
    "minutes": 8,
    "intro": "Learn how organizations define security requirements, assess risk and demonstrate compliance. This lesson introduces the main ideas, vocabulary and safe ways to keep learning.",
    "analogy": "Think of this domain as a toolkit. Each tool solves a particular problem, and understanding when and why to use it is more important than memorizing names.",
    "sections": [
      [
        "Core ideas",
        [
          "Start by understanding the purpose of governance, risk & compliance and the problems it is designed to solve.",
          "Learn the core terminology before jumping into tools or advanced techniques.",
          "Understand how this domain connects to people, processes, technology and risk."
        ]
      ],
      [
        "Real-world practice",
        [
          "Use a legal lab, your own systems or an environment where you have explicit permission.",
          "Record what you observe and explain why it matters.",
          "Prefer small, repeatable exercises over copying commands without understanding them."
        ]
      ],
      [
        "Security perspective",
        [
          "Identify common failure modes and the controls that reduce risk.",
          "Understand what useful evidence looks like when something goes wrong.",
          "Document assumptions, limitations and recommended next steps."
        ]
      ]
    ],
    "example": "A security team uses governance, risk & compliance as part of a wider defense program. The value comes from combining technical controls with clear ownership, monitoring and repeatable procedures.",
    "practical": [
      [
        "Create a learning note",
        "Write down the goal, key terms, one real-world example, one risk and one defensive control."
      ],
      [
        "Build a safe practice habit",
        "Use a lab or test environment, record the result and explain what the result does and does not prove."
      ]
    ],
    "questions": [
      [
        "Why is this domain important?",
        "It helps organizations reduce a particular class of technology or operational risk."
      ],
      [
        "What is a good way to practice?",
        "Use authorized labs, document observations and connect each technique to a defensive purpose."
      ],
      [
        "Why does context matter?",
        "The same tool or event can mean different things depending on the environment, permissions and business purpose."
      ]
    ],
    "quiz": {
      "question": "What is the best starting point when learning governance, risk & compliance?",
      "options": [
        "Memorize tool commands without context",
        "Understand the problem, core concepts and safe practice boundaries",
        "Run tests against random public systems",
        "Skip fundamentals"
      ],
      "answer": 1,
      "explanation": "Understanding the problem and fundamentals gives tools and techniques meaningful context."
    }
  }
];

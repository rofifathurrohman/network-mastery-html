// sidebar.js

// --- 1. DATABASE KONTEN (MODUL 1 - 11) ---
const courseData = [
    {
        title: "Modul 1: Fondasi Jaringan",
        folder: "modul-1",
        chapters: [
            {
                title: "Bab 1: Pengantar & Peta Jalan",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. Apa Itu Jaringan?" },
                    { file: "1.2.html", title: "1.2. Physical & Logical Topology" },
                    { file: "1.3.html", title: "1.3. OSI Layer & TCP/IP" },
                    { file: "1.4.html", title: "1.4. Model Komunikasi" }
                ]
            },
            {
                title: "Bab 2: Media Transmisi (Layer 1)",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. Kabel Tembaga" },
                    { file: "2.2.html", title: "2.2. Fiber Optik" },
                    { file: "2.3.html", title: "2.3. Nirkabel" }
                ]
            },
            {
                title: "Bab 3: Perangkat Keras & Switching",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. NIC" },
                    { file: "3.2.html", title: "3.2. MAC Address" },
                    { file: "3.3.html", title: "3.3. Switch" },
                    { file: "3.4.html", title: "3.4. ARP" }
                ]
            },
            {
                title: "Bab 4: Logika Pengalamatan (L3)",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. Struktur IPv4" },
                    { file: "4.2.html", title: "4.2. Anatomi IP" },
                    { file: "4.3.html", title: "4.3. Klasifikasi IP" }
                ]
            },
            {
                title: "Bab 5: Subnetting",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. Subnet Mask & CIDR" },
                    { file: "5.2.html", title: "5.2. Menghitung Subnet" },
                    { file: "5.3.html", title: "5.3. Studi Kasus" }
                ]
            },
            {
                title: "Bab 6: Transport & Protokol",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. TCP vs UDP" },
                    { file: "6.2.html", title: "6.2. Port Number" }
                ]
            },
            {
                title: "Bab 7: Layanan Infrastruktur",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. DHCP" },
                    { file: "7.2.html", title: "7.2. DNS" },
                    { file: "7.3.html", title: "7.3. NAT" }
                ]
            },
            {
                title: "Bab 8: Diagnosa & Troubleshooting",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. Filosofi Troubleshooting" },
                    { file: "8.2.html", title: "8.2. Toolkit CLI" },
                    { file: "8.3.html", title: "8.3. Simulasi Kasus" }
                ]
            }
        ]
    },
    {
        title: "Modul 2: Konfigurasi Dasar RouterOS",
        folder: "modul-2",
        chapters: [
            {
                title: "Bab 1: Ekosistem MikroTik",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. RouterOS & RouterBOARD" },
                    { file: "1.2.html", title: "1.2. Klasifikasi Perangkat" },
                    { file: "1.3.html", title: "1.3. Lisensi" }
                ]
            },
            {
                title: "Bab 2: Akses Pertama",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. WinBox" },
                    { file: "2.2.html", title: "2.2. Default Config" },
                    { file: "2.3.html", title: "2.3. Metode Alternatif" }
                ]
            },
            {
                title: "Bab 3: Manajemen Interface",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. Penamaan Interface" },
                    { file: "3.2.html", title: "3.2. User & Security" },
                    { file: "3.3.html", title: "3.3. Safe Mode" }
                ]
            },
            {
                title: "Bab 4: Koneksi Internet (WAN)",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. DHCP Client" },
                    { file: "4.2.html", title: "4.2. Static IP" },
                    { file: "4.3.html", title: "4.3. PPPoE Client" }
                ]
            },
            {
                title: "Bab 5: Jaringan Lokal (LAN)",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. Konsep Bridge" },
                    { file: "5.2.html", title: "5.2. Konfigurasi IP LAN" }
                ]
            },
            {
                title: "Bab 6: Layanan Otomatisasi",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. DHCP Server" },
                    { file: "6.2.html", title: "6.2. DNS Caching" },
                    { file: "6.3.html", title: "6.3. Static DNS" }
                ]
            },
            {
                title: "Bab 7: Gerbang Internet (NAT)",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. Logika NAT" },
                    { file: "7.2.html", title: "7.2. Masquerade" }
                ]
            },
            {
                title: "Bab 8: Maintenance",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. Backup" },
                    { file: "8.2.html", title: "8.2. Update RouterOS" },
                    { file: "8.3.html", title: "8.3. Reset Config" }
                ]
            }
        ]
    },
    {
        title: "Modul 3: Manajemen Trafik & Keamanan",
        folder: "modul-3",
        chapters: [
            {
                title: "Bab 1: Dasar QoS",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. Terminologi QoS" },
                    { file: "1.2.html", title: "1.2. Simple Queue" },
                    { file: "1.3.html", title: "1.3. Time-Based Queue" }
                ]
            },
            {
                title: "Bab 2: Advanced QoS (PCQ)",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. Masalah Simple Queue" },
                    { file: "2.2.html", title: "2.2. PCQ" },
                    { file: "2.3.html", title: "2.3. Implementasi" }
                ]
            },
            {
                title: "Bab 3: Firewall Filter",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. Anatomi Rule" },
                    { file: "3.2.html", title: "3.2. Hardening" },
                    { file: "3.3.html", title: "3.3. Address List" }
                ]
            },
            {
                title: "Bab 4: Mangle",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. Layer 7 Protocol" },
                    { file: "4.2.html", title: "4.2. Konsep Mangle" },
                    { file: "4.3.html", title: "4.3. Time Filter" }
                ]
            },
            {
                title: "Bab 5: Wireless",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. Mode Wireless" },
                    { file: "5.2.html", title: "5.2. Protocol Proprietary" },
                    { file: "5.3.html", title: "5.3. Tuning" }
                ]
            },
            {
                title: "Bab 6: Hotspot",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. Setup Hotspot" },
                    { file: "6.2.html", title: "6.2. User Profile" },
                    { file: "6.3.html", title: "6.3. Login Page" },
                    { file: "6.4.html", title: "6.4. Walled Garden" }
                ]
            },
            {
                title: "Bab 7: VPN Dasar",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. Konsep Tunnel" },
                    { file: "7.2.html", title: "7.2. Tipe VPN" },
                    { file: "7.3.html", title: "7.3. IP Cloud" }
                ]
            },
            {
                title: "Bab 8: Web Proxy",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. Konsep Proxy" },
                    { file: "8.2.html", title: "8.2. Access Control" }
                ]
            },
            {
                title: "Bab 9: Tools Diagnosa",
                folder: "bab-9",
                lessons: [
                    { file: "9.1.html", title: "9.1. Torch" },
                    { file: "9.2.html", title: "9.2. Graphing" },
                    { file: "9.3.html", title: "9.3. Logging" }
                ]
            },
            {
                title: "Bab 10: Studi Kasus Modul 3",
                folder: "bab-10",
                lessons: [{ file: "10.1.html", title: "10.1. Lab Akhir" }]
            }
        ]
    },
    {
        title: "Modul 4: Routing & Skala Besar",
        folder: "modul-4",
        chapters: [
            {
                title: "Bab 1: Routing Table",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. Route Selection" },
                    { file: "1.2.html", title: "1.2. Static Routing" }
                ]
            },
            {
                title: "Bab 2: Multi-WAN Failover",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. Basic Failover" },
                    { file: "2.2.html", title: "2.2. Recursive Routing" }
                ]
            },
            {
                title: "Bab 3: Load Balancing",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. Konsep LB" },
                    { file: "3.2.html", title: "3.2. PCC 2 Line" },
                    { file: "3.3.html", title: "3.3. Policy Based Routing" }
                ]
            },
            {
                title: "Bab 4: VLAN",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. Konsep VLAN" },
                    { file: "4.2.html", title: "4.2. VLAN Filtering" },
                    { file: "4.3.html", title: "4.3. Management VLAN" }
                ]
            },
            {
                title: "Bab 5: OSPF",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. Static vs Dynamic" },
                    { file: "5.2.html", title: "5.2. Single Area OSPF" },
                    { file: "5.3.html", title: "5.3. Redistribute" }
                ]
            },
            {
                title: "Bab 6: Site-to-Site VPN",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. EoIP" },
                    { file: "6.2.html", title: "6.2. IPIP & GRE" },
                    { file: "6.3.html", title: "6.3. IPSec Security" }
                ]
            },
            {
                title: "Bab 7: High Availability",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. Konsep VRRP" },
                    { file: "7.2.html", title: "7.2. Master & Backup" }
                ]
            },
            {
                title: "Bab 8: User Manager (Radius)",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. Konsep AAA" },
                    { file: "8.2.html", title: "8.2. Implementasi" }
                ]
            },
            {
                title: "Bab 9: Scripting",
                folder: "bab-9",
                lessons: [
                    { file: "9.1.html", title: "9.1. Dasar Scripting" },
                    { file: "9.2.html", title: "9.2. Scheduler" },
                    { file: "9.3.html", title: "9.3. Netwatch" }
                ]
            },
            {
                title: "Bab 10: Final Lab",
                folder: "bab-10",
                lessons: [
                    { file: "10.1.html", title: "10.1. Packet Sniffer" },
                    { file: "10.2.html", title: "10.2. ISP Mini Build" }
                ]
            }
        ]
    },
    {
        title: "Modul 5: ISP & Otomatisasi",
        folder: "modul-5",
        chapters: [
            {
                title: "Bab 1: RouterOS v7",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. v6 vs v7" },
                    { file: "1.2.html", title: "1.2. WireGuard" },
                    { file: "1.3.html", title: "1.3. REST API" }
                ]
            },
            {
                title: "Bab 2: MPLS",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. Konsep MPLS" },
                    { file: "2.2.html", title: "2.2. LDP & VPLS" }
                ]
            },
            {
                title: "Bab 3: BGP",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. Konsep BGP" },
                    { file: "3.2.html", title: "3.2. Implementasi" },
                    { file: "3.3.html", title: "3.3. Routing Filters" }
                ]
            },
            {
                title: "Bab 4: IPv6",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. Struktur IPv6" },
                    { file: "4.2.html", title: "4.2. Dual Stack" }
                ]
            },
            {
                title: "Bab 5: Container",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. Konsep Docker" },
                    { file: "5.2.html", title: "5.2. Pi-Hole" }
                ]
            },
            {
                title: "Bab 6: Python Automation",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. MikroTik API" },
                    { file: "6.2.html", title: "6.2. Case Studies" }
                ]
            },
            {
                title: "Bab 7: The Dude",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. Instalasi" },
                    { file: "7.2.html", title: "7.2. Mapping" }
                ]
            },
            {
                title: "Bab 8: User Manager v5",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. Web Interface" },
                    { file: "8.2.html", title: "8.2. Customization" }
                ]
            },
            {
                title: "Bab 9: ZeroTier",
                folder: "bab-9",
                lessons: [
                    { file: "9.1.html", title: "9.1. Intro ZeroTier" },
                    { file: "9.2.html", title: "9.2. Implementasi" }
                ]
            },
            {
                title: "Bab 10: Bonding",
                folder: "bab-10",
                lessons: [
                    { file: "10.1.html", title: "10.1. Konsep Bonding" },
                    { file: "10.2.html", title: "10.2. Mode Bonding" },
                    { file: "10.3.html", title: "10.3. Lab" }
                ]
            }
        ]
    },
    {
        title: "Modul 6: Security Hardening",
        folder: "modul-6",
        chapters: [
            {
                title: "Bab 1: Filosofi",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. Zero Trust" },
                    { file: "1.2.html", title: "1.2. Service Mgmt" },
                    { file: "1.3.html", title: "1.3. Neighbor Disc" }
                ]
            },
            {
                title: "Bab 2: Port Knocking",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. Konsep" },
                    { file: "2.2.html", title: "2.2. Implementasi" }
                ]
            },
            {
                title: "Bab 3: Anti-DDoS",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. Raw vs Filter" },
                    { file: "3.2.html", title: "3.2. Mitigasi" }
                ]
            },
            {
                title: "Bab 4: Common Attacks",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. Brute Force" },
                    { file: "4.2.html", title: "4.2. Port Scan" },
                    { file: "4.3.html", title: "4.3. Bogon IP" }
                ]
            },
            {
                title: "Bab 5: L2 Security",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. DHCP Snooping" },
                    { file: "5.2.html", title: "5.2. ARP Poisoning" },
                    { file: "5.3.html", title: "5.3. Port Isolation" }
                ]
            },
            {
                title: "Bab 6: SSL/TLS",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. Kriptografi" },
                    { file: "6.2.html", title: "6.2. Let's Encrypt" }
                ]
            },
            {
                title: "Bab 7: IPSec",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. Anatomi IPSec" },
                    { file: "7.2.html", title: "7.2. Site-to-Site" }
                ]
            },
            {
                title: "Bab 8: Web Filtering",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. DNS Static" },
                    { file: "8.2.html", title: "8.2. DoH" }
                ]
            },
            {
                title: "Bab 9: Logging & Forensik",
                folder: "bab-9",
                lessons: [
                    { file: "9.1.html", title: "9.1. Log Rules" },
                    { file: "9.2.html", title: "9.2. Syslog" },
                    { file: "9.3.html", title: "9.3. NetFlow" }
                ]
            },
            {
                title: "Bab 10: Lab",
                folder: "bab-10",
                lessons: [{ file: "10.1.html", title: "10.1. Red vs Blue Team" }]
            }
        ]
    },
    {
        title: "Modul 7: Wireless Engineering",
        folder: "modul-7",
        chapters: [
            {
                title: "Bab 1: Fisika Radio",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. Gelombang" },
                    { file: "1.2.html", title: "1.2. Fresnel Zone" },
                    { file: "1.3.html", title: "1.3. Link Budget" }
                ]
            },
            {
                title: "Bab 2: PTP Jarak Jauh",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. Bridge PTP" },
                    { file: "2.2.html", title: "2.2. Pointing" }
                ]
            },
            {
                title: "Bab 3: PTMP WISP",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. Hidden Node" },
                    { file: "3.2.html", title: "3.2. Sektoral" },
                    { file: "3.3.html", title: "3.3. TDMA" }
                ]
            },
            {
                title: "Bab 4: WifiWave2",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. Intro WiFi 6" },
                    { file: "4.2.html", title: "4.2. Konfigurasi" }
                ]
            },
            {
                title: "Bab 5: CAPsMAN",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. Arsitektur" },
                    { file: "5.2.html", title: "5.2. Konfigurasi" },
                    { file: "5.3.html", title: "5.3. Provisioning" }
                ]
            },
            {
                title: "Bab 6: Roaming",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. Datapath" },
                    { file: "6.2.html", title: "6.2. Seamless Roaming" }
                ]
            },
            {
                title: "Bab 7: Mesh",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. WDS" },
                    { file: "7.2.html", title: "7.2. HWMP+" }
                ]
            },
            {
                title: "Bab 8: Security",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. Spectral Scan" },
                    { file: "8.2.html", title: "8.2. Secure Link" }
                ]
            },
            {
                title: "Bab 9: Diagnosa",
                folder: "bab-9",
                lessons: [
                    { file: "9.1.html", title: "9.1. Parameter Kualitas" },
                    { file: "9.2.html", title: "9.2. Masalah Umum" }
                ]
            },
            {
                title: "Bab 10: Studi Kasus",
                folder: "bab-10",
                lessons: [{ file: "10.1.html", title: "10.1. WISP & Hotel" }]
            }
        ]
    },
    {
        title: "Modul 8: SysAdmin & Diagnosa",
        folder: "modul-8",
        chapters: [
            {
                title: "Bab 1: Resource",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. Disk Management" },
                    { file: "1.2.html", title: "1.2. Monitoring" }
                ]
            },
            {
                title: "Bab 2: Notifikasi",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. Email" },
                    { file: "2.2.html", title: "2.2. Log" },
                    { file: "2.3.html", title: "2.3. Syslog Server" }
                ]
            },
            {
                title: "Bab 3: SNMP",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. Intro SNMP" },
                    { file: "3.2.html", title: "3.2. Integrasi NMS" },
                    { file: "3.3.html", title: "3.3. Trap" }
                ]
            },
            {
                title: "Bab 4: Diagnosa L1",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. Cable Test" },
                    { file: "4.2.html", title: "4.2. Interface Stats" },
                    { file: "4.3.html", title: "4.3. Loop Protect" }
                ]
            },
            {
                title: "Bab 5: Diagnosa L2/L3",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. Sniffer" },
                    { file: "5.2.html", title: "5.2. IP Scan" },
                    { file: "5.3.html", title: "5.3. Profiler" }
                ]
            },
            {
                title: "Bab 6: BTest",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. Bandwidth Test" },
                    { file: "6.2.html", title: "6.2. Throughput" },
                    { file: "6.3.html", title: "6.3. Traffic Gen" }
                ]
            },
            {
                title: "Bab 7: Scripting",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. Netwatch Script" },
                    { file: "7.2.html", title: "7.2. Fetch" },
                    { file: "7.3.html", title: "7.3. Telegram Bot" }
                ]
            },
            {
                title: "Bab 8: Recovery",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. Reset Fisik" },
                    { file: "8.2.html", title: "8.2. Netinstall" },
                    { file: "8.3.html", title: "8.3. Flashfig" }
                ]
            },
            {
                title: "Bab 9: Hardware Khusus",
                folder: "bab-9",
                lessons: [
                    { file: "9.1.html", title: "9.1. USB & LTE" },
                    { file: "9.2.html", title: "9.2. LCD" },
                    { file: "9.3.html", title: "9.3. Health" }
                ]
            },
            {
                title: "Bab 10: Kasus",
                folder: "bab-10",
                lessons: [{ file: "10.1.html", title: "10.1. Unstable Network" }]
            }
        ]
    },
    {
        title: "Modul 9: Switching & Cloud",
        folder: "modul-9",
        chapters: [
            {
                title: "Bab 1: CRS Series",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. ROS vs SwOS" },
                    { file: "1.2.html", title: "1.2. Switch Chip" }
                ]
            },
            {
                title: "Bab 2: L2 HW Offload",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. Konsep" },
                    { file: "2.2.html", title: "2.2. Bridge VLAN" }
                ]
            },
            {
                title: "Bab 3: L3 HW Offload",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. Intro L3HW" },
                    { file: "3.2.html", title: "3.2. Syarat" },
                    { file: "3.3.html", title: "3.3. Inter-VLAN" }
                ]
            },
            {
                title: "Bab 4: CHR",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. Instalasi Cloud" },
                    { file: "4.2.html", title: "4.2. Lisensi" }
                ]
            },
            {
                title: "Bab 5: MC-LAG",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. Masalah STP" },
                    { file: "5.2.html", title: "5.2. MC-LAG" }
                ]
            },
            {
                title: "Bab 6: Switch Security",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. ACL" },
                    { file: "6.2.html", title: "6.2. Storm Control" },
                    { file: "6.3.html", title: "6.3. Option 82" }
                ]
            },
            {
                title: "Bab 7: Mirroring",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. Port Mirroring" },
                    { file: "7.2.html", title: "7.2. RSPAN" }
                ]
            },
            {
                title: "Bab 8: Switch QoS",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. Rate Limiting" },
                    { file: "8.2.html", title: "8.2. DSCP Mapping" }
                ]
            },
            {
                title: "Bab 9: VXLAN",
                folder: "bab-9",
                lessons: [
                    { file: "9.1.html", title: "9.1. Keterbatasan VLAN" },
                    { file: "9.2.html", title: "9.2. Implementasi" }
                ]
            },
            {
                title: "Bab 10: Kasus",
                folder: "bab-10",
                lessons: [{ file: "10.1.html", title: "10.1. Hybrid Cloud" }]
            }
        ]
    },
    {
        title: "Modul 10: Arsitektur & IoT",
        folder: "modul-10",
        chapters: [
            {
                title: "Bab 1: Prinsip Desain",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. HLD vs LLD" },
                    { file: "1.2.html", title: "1.2. Hierarki Enterprise" }
                ]
            },
            {
                title: "Bab 2: IoT",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. Ekosistem IoT" },
                    { file: "2.2.html", title: "2.2. Bluetooth" },
                    { file: "2.3.html", title: "2.3. LoRaWAN" }
                ]
            },
            {
                title: "Bab 3: Automation",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. IaC" },
                    { file: "3.2.html", title: "3.2. Ansible" },
                    { file: "3.3.html", title: "3.3. CI/CD" }
                ]
            },
            {
                title: "Bab 4: Traffic Eng",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. TE Tunnels" },
                    { file: "4.2.html", title: "4.2. BGP Attributes" }
                ]
            },
            {
                title: "Bab 5: Dokumentasi",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. Topologi Standar" },
                    { file: "5.2.html", title: "5.2. Handover" }
                ]
            },
            {
                title: "Bab 6: Bisnis",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. BOQ" },
                    { file: "6.2.html", title: "6.2. Managed Service" }
                ]
            },
            {
                title: "Bab 7: Audit",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. Assessment" },
                    { file: "7.2.html", title: "7.2. Pentest" },
                    { file: "7.3.html", title: "7.3. Compliance" }
                ]
            },
            {
                title: "Bab 8: Integrasi",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. Self-Service" },
                    { file: "8.2.html", title: "8.2. Bot Lanjutan" }
                ]
            },
            {
                title: "Bab 9: Capstone 1",
                folder: "bab-9",
                lessons: [{ file: "9.1.html", title: "9.1. Perencanaan" }]
            },
            {
                title: "Bab 10: Capstone 2",
                folder: "bab-10",
                lessons: [{ file: "10.1.html", title: "10.1. Implementasi" }]
            }
        ]
    },
    {
        title: "Modul 11: Sertifikasi",
        folder: "modul-11",
        chapters: [
            {
                title: "Bab 1: Peta Jalan",
                folder: "bab-1",
                lessons: [
                    { file: "1.1.html", title: "1.1. Hierarki" },
                    { file: "1.2.html", title: "1.2. Sistem Ujian" }
                ]
            },
            {
                title: "Bab 2: MTCNA",
                folder: "bab-2",
                lessons: [
                    { file: "2.1.html", title: "2.1. Topik Jebakan" },
                    { file: "2.2.html", title: "2.2. Bedah Soal" },
                    { file: "2.3.html", title: "2.3. Simulasi" }
                ]
            },
            {
                title: "Bab 3: MTCRE",
                folder: "bab-3",
                lessons: [
                    { file: "3.1.html", title: "3.1. OSPF" },
                    { file: "3.2.html", title: "3.2. VPN" },
                    { file: "3.3.html", title: "3.3. Routing" }
                ]
            },
            {
                title: "Bab 4: MTCTCE",
                folder: "bab-4",
                lessons: [
                    { file: "4.1.html", title: "4.1. Packet Flow" },
                    { file: "4.2.html", title: "4.2. QoS & Proxy" }
                ]
            },
            {
                title: "Bab 5: MTCSE",
                folder: "bab-5",
                lessons: [
                    { file: "5.1.html", title: "5.1. Attack" },
                    { file: "5.2.html", title: "5.2. Crypto" }
                ]
            },
            {
                title: "Bab 6: MTCWE",
                folder: "bab-6",
                lessons: [
                    { file: "6.1.html", title: "6.1. RF Theory" },
                    { file: "6.2.html", title: "6.2. Wireless Feat" }
                ]
            },
            {
                title: "Bab 7: MTCINE",
                folder: "bab-7",
                lessons: [
                    { file: "7.1.html", title: "7.1. BGP" },
                    { file: "7.2.html", title: "7.2. MPLS & TE" }
                ]
            },
            {
                title: "Bab 8: Strategi",
                folder: "bab-8",
                lessons: [
                    { file: "8.1.html", title: "8.1. Pola Soal" },
                    { file: "8.2.html", title: "8.2. Waktu" },
                    { file: "8.3.html", title: "8.3. Wiki" }
                ]
            },
            {
                title: "Bab 9: Lab Mandiri",
                folder: "bab-9",
                lessons: [
                    { file: "9.1.html", title: "9.1. Topologi Lab" },
                    { file: "9.2.html", title: "9.2. Dump Analysis" }
                ]
            },
            {
                title: "Bab 10: Try Out",
                folder: "bab-10",
                lessons: [{ file: "10.1.html", title: "10.1. Simulasi Akhir" }]
            }
        ]
    }
];

// --- 2. LOGIC RENDER SIDEBAR ---
function initSidebar() {
    // A. Tentukan Prefix Path (Mundur berapa langkah ke root?)
    const scriptTag = document.querySelector('script[src$="sidebar.js"]');
    const scriptSrc = scriptTag.getAttribute('src'); 
    const rootPrefix = scriptSrc.replace('sidebar.js', '');

    // B. Build HTML String dari Data Object
    let sidebarHTML = `
        <div class="sidebar-header">
            <h3 style="margin:0; font-size:1.25rem; font-weight:800; color:var(--text-dark);">MikroTik Masterclass</h3>
            <span style="font-size:0.85rem; color:var(--text-muted); font-weight:500; display:block; margin-top:4px;">From Zero to Hero Network Engineer</span>
        </div>
        <div class="sidebar-content">
            <div style="padding: 0 8px;"> <div class="module-header" onclick="location.href='${rootPrefix}index.html'" style="margin-bottom: 10px;">
                     <span style="display:flex; align-items:center; gap:10px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                        Dashboard
                     </span>
                </div>
            </div>
    `;

    // Loop Modul
    courseData.forEach((modul, mIndex) => {
        sidebarHTML += `
            <div class="module-section">
                <div class="module-header" onclick="toggleModule(this)">
                    <span>${modul.title}</span>
                    <span class="chevron">▼</span>
                </div>
                <ul class="lesson-list">
        `;

        // Loop Bab (Chapter)
        modul.chapters.forEach((bab) => {
            // Label Bab
            sidebarHTML += `<li class="chapter-label">${bab.title}</li>`;

            // Loop Lessons (Sub-bab)
            bab.lessons.forEach((lesson) => {
                const linkPath = `${rootPrefix}${modul.folder}/${bab.folder}/${lesson.file}`;
                sidebarHTML += `
                    <li class="lesson-item">
                        <a href="${linkPath}">
                            <span>${lesson.title}</span>
                        </a>
                    </li>
                `;
            });
        });

        sidebarHTML += `</ul></div>`;
    });

    sidebarHTML += `</div>`; // Close content

    // C. Inject ke Container
    const container = document.getElementById('sidebar-container');
    if(container) {
        container.innerHTML = sidebarHTML;
        
        // D. Active State Logic
        const currentUrl = window.location.href.split('#')[0];
        const links = container.querySelectorAll('a');

        links.forEach(link => {
            const href = link.getAttribute('href');
            // Cek simple apakah URL browser mengandung path link ini
            // (Menggunakan teknik 'ends with' atau 'includes' agar aman di local file)
            const cleanHref = href.replace(/\.\.\//g, ''); // Hapus ../ untuk perbandingan

            if (currentUrl.includes(cleanHref)) {
                link.classList.add('current-page');
                
                // Buka Accordion Induknya
                const parentList = link.closest('.lesson-list');
                if(parentList) {
                    parentList.classList.add('active');
                    const header = parentList.previousElementSibling;
                    const chevron = header.querySelector('.chevron');
                    if(chevron) chevron.style.transform = "rotate(180deg)";
                }
            }
        });
    }
}

// E. Helper Toggle Accordion
window.toggleModule = function(header) {
    const list = header.nextElementSibling;
    list.classList.toggle('active');
    
    const chevron = header.querySelector('.chevron');
    if(list.classList.contains('active')) {
        chevron.style.transform = "rotate(180deg)";
    } else {
        chevron.style.transform = "rotate(0deg)";
    }
}

document.addEventListener("DOMContentLoaded", initSidebar);
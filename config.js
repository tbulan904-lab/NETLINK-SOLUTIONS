/* ==========================================================================
   NETLINK SOLUTIONS - Centralized Site, Pricing & Testimonials Configuration
   --------------------------------------------------------------------------
   Edit prices, packages, contact details, and client testimonials in this
   single file without modifying HTML or layout code.
   NOTE: Displayed Rupiah (Rp) figures are editable draft estimates pending
   final confirmation from the NETLINK SOLUTIONS business owner.
   ========================================================================== */

window.NETLINK_CONFIG = {
  contact: {
    whatsappNumber: "6287861454963",
    email: "info@netlinksolutions.id",
    address: {
      id: "Jl. Slamet Riyadi No. 125, Laweyan, Surakarta, Jawa Tengah, Indonesia.",
      en: "Jl. Slamet Riyadi No. 125, Laweyan, Surakarta, Central Java, Indonesia."
    },
    serviceArea: {
      id: "Surakarta dan sekitarnya.",
      en: "Surakarta and surrounding areas."
    },
    operatingHours: {
      id: "Senin–Sabtu, 08.00–17.00 WIB.",
      en: "Monday–Saturday, 08:00–17:00 WIB."
    },
    // Optional social links: add valid URLs when official accounts are active.
    socialLinks: []
  },

  /* ------------------------------------------------------------------------
     A. SERVICE PRICING (Editable in one place)
     - Set `isConfirmedPrice: true` once official tariffs are finalized.
     - Keep `isConfirmedPrice: false` to display the transparent "Draft Rate /
       Estimate" indicator alongside clear Rupiah (Rp) placeholders.
     ------------------------------------------------------------------------ */
  servicePricing: [
    {
      id: "fiber-optic",
      isConfirmedPrice: false,
      badge: {
        id: "Rancangan Tarif",
        en: "Draft Estimate"
      },
      priceAmount: "Rp 350.000",
      priceUnit: {
        id: "/ titik instalasi dasar",
        en: "/ base installation point"
      },
      breakdown: {
        id: {
          installation: "Biaya Jasa Instalasi & Terminasi: Rp 350.000",
          hardware: "Perangkat & Kabel Fiber: Rp 8.000 – Rp 15.000 / meter (sesuai kebutuhan)",
          extra: "Biaya Tambahan: Menyesuaikan kondisi jalur & hasil survei lokasi"
        },
        en: {
          installation: "Installation & Splicing Labor: Rp 350.000",
          hardware: "Hardware & Fiber Cable: Rp 8.000 – Rp 15.000 / meter (as needed)",
          extra: "Additional Cost: Based on cable route complexity & site survey"
        }
      },
      name: {
        id: "Fiber Optic Installation",
        en: "Fiber Optic Installation"
      },
      desc: {
        id: "Instalasi jalur kabel fiber optic, terminasi presisi, penataan jalur kabel, dan pengujian redaman koneksi.",
        en: "Fiber optic cabling installation, precision termination, clean cable routing, and signal attenuation testing."
      },
      facilities: {
        id: [
          "Penarikan & penataan kabel fiber optic",
          "Penyambungan / terminasi presisi",
          "Pemasangan perangkat terminal pendukung",
          "Pengujian redaman & kualitas koneksi"
        ],
        en: [
          "Fiber optic cable pulling & routing",
          "Precision splicing & termination",
          "Supporting terminal hardware setup",
          "Signal attenuation & connectivity testing"
        ]
      }
    },
    {
      id: "network-configuration",
      isConfirmedPrice: false,
      badge: {
        id: "Rancangan Tarif",
        en: "Draft Estimate"
      },
      priceAmount: "Rp 250.000",
      priceUnit: {
        id: "/ perangkat (mulai dari)",
        en: "/ device (starting from)"
      },
      breakdown: {
        id: {
          installation: "Biaya Jasa Konfigurasi Router / Switch: Rp 250.000 – Rp 500.000",
          hardware: "Biaya Perangkat (Opsional): Mengikuti tipe router MikroTik / switch",
          extra: "Biaya Tambahan: Konfigurasi multi-segmen / VLAN kompleks"
        },
        en: {
          installation: "Router / Switch Configuration Labor: Rp 250.000 – Rp 500.000",
          hardware: "Hardware Cost (Optional): Depends on MikroTik / switch model",
          extra: "Additional Cost: Complex multi-segment / VLAN architecture"
        }
      },
      name: {
        id: "Network Configuration",
        en: "Network Configuration"
      },
      desc: {
        id: "Konfigurasi router MikroTik, switch, pengaturan LAN dan WAN, manajemen bandwidth, serta optimalisasi jaringan.",
        en: "MikroTik router & switch configuration, LAN/WAN setup, bandwidth management, and network optimization."
      },
      facilities: {
        id: [
          "Konfigurasi router (termasuk MikroTik) & switch",
          "Pengaturan segmen LAN, WAN, DHCP & IP",
          "Manajemen bandwidth & pembagian akses",
          "Optimalisasi stabilitas jaringan lokal"
        ],
        en: [
          "Router (including MikroTik) & switch setup",
          "LAN, WAN, DHCP & IP segmentation",
          "Bandwidth management & access control",
          "Local network stability optimization"
        ]
      }
    },
    {
      id: "internet-provider",
      isConfirmedPrice: false,
      badge: {
        id: "Rancangan Tarif",
        en: "Draft Estimate"
      },
      priceAmount: "Rp 150.000",
      priceUnit: {
        id: "/ pendampingan & setup",
        en: "/ onboarding & local setup"
      },
      breakdown: {
        id: {
          installation: "Biaya Jasa Setup Perangkat Lokal: Rp 150.000",
          hardware: "Tarif Paket & Pasang Provider: Mengikuti ketentuan IndiHome / Biznet / Iconnet",
          extra: "Biaya Tambahan: Penambahan access point / router tambahan di lokasi"
        },
        en: {
          installation: "Local Device Setup Service: Rp 150.000",
          hardware: "Provider Plan & Setup Fee: Follows IndiHome / Biznet / Iconnet terms",
          extra: "Additional Cost: Extra access points or secondary routers on site"
        }
      },
      name: {
        id: "Internet Provider Support",
        en: "Internet Provider Support"
      },
      desc: {
        id: "Bantuan pengajuan dan pemasangan internet provider (IndiHome, Biznet, Iconnet) serta pengaturan perangkat pelanggan.",
        en: "Assistance with internet provider registration and setup (IndiHome, Biznet, Iconnet) plus local device configuration."
      },
      facilities: {
        id: [
          "Konsultasi pilihan layanan provider",
          "Pemeriksaan ketersediaan jaringan di lokasi",
          "Pendampingan proses pemasangan",
          "Pengaturan perangkat sesuai kewenangan"
        ],
        en: [
          "Provider plan consultation",
          "On-site network coverage check",
          "Installation process assistance",
          "Customer device setup within scope"
        ]
      }
    },
    {
      id: "technical-maintenance",
      isConfirmedPrice: false,
      badge: {
        id: "Rancangan Tarif",
        en: "Draft Estimate"
      },
      priceAmount: "Rp 200.000",
      priceUnit: {
        id: "/ kunjungan teknisi",
        en: "/ technician visit"
      },
      breakdown: {
        id: {
          installation: "Biaya Jasa Pemeriksaan & Troubleshooting: Rp 200.000 / kunjungan",
          hardware: "Penggantian Kabel / Konektor (Jika Perlu): Rp 50.000 – Rp 300.000",
          extra: "Biaya Tambahan: Tersedia opsi kontrak pemeliharaan berkala"
        },
        en: {
          installation: "Inspection & Troubleshooting Labor: Rp 200.000 / visit",
          hardware: "Cable / Connector Replacement (If Needed): Rp 50.000 – Rp 300.000",
          extra: "Additional Cost: Optional scheduled maintenance retainer available"
        }
      },
      name: {
        id: "Technical Maintenance",
        en: "Technical Maintenance"
      },
      desc: {
        id: "Pemeriksaan berkala, identifikasi gangguan konektivitas, perapian kabel, serta troubleshooting perangkat jaringan.",
        en: "Routine inspection, connectivity fault diagnosis, cable tidying, and network equipment troubleshooting."
      },
      facilities: {
        id: [
          "Pemeriksaan perangkat & koneksi jaringan",
          "Identifikasi & penanganan troubleshooting",
          "Perawatan serta perapian instalasi kabel",
          "Evaluasi konfigurasi jaringan berjalan"
        ],
        en: [
          "Network hardware & link inspection",
          "Fault diagnosis & troubleshooting",
          "Cable installation maintenance & tidying",
          "Active network configuration review"
        ]
      }
    }
  ],

  /* ------------------------------------------------------------------------
     B. SERVICE PACKAGES (Basic, Professional, Enterprise)
     ------------------------------------------------------------------------ */
  packages: [
    {
      id: "basic",
      tierCode: "PKG-01",
      featured: false,
      isConfirmedPrice: false,
      name: {
        id: "BASIC PACKAGE",
        en: "BASIC PACKAGE"
      },
      target: {
        id: "Kebutuhan Jaringan Sederhana",
        en: "Simple Home & Small Setup"
      },
      badge: {
        id: "Mulai Dari (Draft)",
        en: "Starting From (Draft)"
      },
      priceDisplay: "Rp 500.000",
      priceSub: {
        id: "Estimasi jasa instalasi dasar (belum termasuk perangkat)",
        en: "Estimated base setup labor (hardware excluded)"
      },
      note: {
        id: "Cocok untuk hunian pribadi, kos, atau ruang kerja kecil yang membutuhkan koneksi rapi dan stabil.",
        en: "Suitable for residences or compact workspaces needing a neat, dependable connection."
      },
      facilities: {
        id: [
          "Konsultasi kebutuhan jaringan & perangkat",
          "Pemasangan 1 unit router / access point dasar",
          "Penataan kabel area kerja atau rumah (maks. 15m)",
          "Pengaturan Wi-Fi & IP dasar",
          "Pengujian konektivitas setelah instalasi"
        ],
        en: [
          "Network & hardware requirement consultation",
          "Setup of 1 basic router / access point",
          "Clean cable routing for home or room (up to 15m)",
          "Basic Wi-Fi & IP configuration",
          "Post-installation connectivity testing"
        ]
      },
      ctaLabel: {
        id: "Pilih Paket Basic",
        en: "Choose Basic"
      }
    },
    {
      id: "professional",
      tierCode: "PKG-02",
      featured: true,
      isConfirmedPrice: false,
      name: {
        id: "PROFESSIONAL PACKAGE",
        en: "PROFESSIONAL PACKAGE"
      },
      target: {
        id: "Rumah Besar & Bisnis Skala Menengah",
        en: "Homes & Mid-Sized Businesses"
      },
      badge: {
        id: "Mulai Dari (Draft)",
        en: "Starting From (Draft)"
      },
      priceDisplay: "Rp 1.250.000",
      priceSub: {
        id: "Estimasi jasa & setup jaringan (perangkat sesuai pilihan)",
        en: "Estimated labor & setup (hardware priced by selection)"
      },
      note: {
        id: "Ideal untuk kantor, kafe, toko, klinik, atau rumah bertingkat dengan kebutuhan manajemen bandwidth & cakupan merata.",
        en: "Ideal for offices, retail, clinics, or multi-floor homes needing bandwidth control and wider coverage."
      },
      facilities: {
        id: [
          "Survei lokasi & perencanaan topologi jaringan",
          "Instalasi jalur fiber optic / LAN terstruktur",
          "Konfigurasi MikroTik (bandwidth & segmentasi LAN)",
          "Pengaturan multi-access point untuk cakupan merata",
          "Pengujian stabilitas & dokumentasi dasar jaringan"
        ],
        en: [
          "On-site survey & network topology planning",
          "Structured fiber optic / LAN cabling",
          "MikroTik setup (bandwidth & LAN segmentation)",
          "Multi-access point tuning for even coverage",
          "Stability testing & basic network documentation"
        ]
      },
      ctaLabel: {
        id: "Konsultasi Paket Professional",
        en: "Consult Professional"
      }
    },
    {
      id: "enterprise",
      tierCode: "PKG-03",
      featured: false,
      isConfirmedPrice: false,
      name: {
        id: "ENTERPRISE PACKAGE",
        en: "ENTERPRISE PACKAGE"
      },
      target: {
        id: "Infrastruktur Jaringan Perusahaan",
        en: "Corporate & Institutional Infrastructure"
      },
      badge: {
        id: "Mulai Dari (Draft)",
        en: "Starting From (Draft)"
      },
      priceDisplay: "Rp 3.000.000+",
      priceSub: {
        id: "Rancangan awal — finalisasi sesuai survei & spesifikasi",
        en: "Initial draft — finalized per site survey & specs"
      },
      note: {
        id: "Dirancang untuk gedung kantor, sekolah, institusi, atau area komersial dengan kebutuhan infrastruktur menyeluruh.",
        en: "Tailored for corporate offices, schools, institutions, and commercial sites requiring full-scale infrastructure."
      },
      facilities: {
        id: [
          "Survei teknis & desain infrastruktur lengkap",
          "Instalasi backbone fiber optic & penataan rack server",
          "Konfigurasi router, switch manageable & WAN/LAN",
          "Pengujian redaman & performa multi-segmen",
          "Opsi dukungan pemeliharaan berkala (maintenance)"
        ],
        en: [
          "Technical survey & full infrastructure blueprint",
          "Fiber backbone installation & server rack tidying",
          "Router, managed switch & WAN/LAN configuration",
          "Multi-segment signal & performance testing",
          "Scheduled technical maintenance support options"
        ]
      },
      ctaLabel: {
        id: "Konsultasi Enterprise",
        en: "Consult Enterprise"
      }
    }
  ],

  /* ------------------------------------------------------------------------
     C. TESTIMONIALS (Placeholder slots — replace with verified client quotes)
     - Set `isPlaceholder: false` and `verified: true` only when adding a real,
       verified client review.
     - Optional fields for verified reviews: `rating` (1-5), `reviewDate` (string),
       `location` (string), `highlight` ({ id, en }).
     - Optional `reviewSubmissionEndpoint`: set a backend API URL when ready to
       persist submitted reviews for moderation.
     ------------------------------------------------------------------------ */
  reviewSubmissionEndpoint: "",

  testimonials: [
    {
      id: "t1",
      isPlaceholder: true,
      verified: false,
      rating: null,
      reviewDate: null,
      initials: "KR",
      variant: "featured-slot",
      focusTag: {
        id: "Contoh Fokus: Kerapian Instalasi Fiber",
        en: "Sample Focus: Fiber Installation Neatness"
      },
      customerName: {
        id: "[Contoh Ulasan — Klien Residensial]",
        en: "[Sample Review — Residential Client]"
      },
      serviceType: {
        id: "Instalasi Fiber Optic & Wi-Fi Rumah",
        en: "Fiber Optic & Home Wi-Fi Setup"
      },
      quote: {
        id: "[Contoh ulasan placeholder: Slot ini disiapkan untuk pengalaman nyata pelanggan rumah tangga mengenai proses penarikan kabel fiber optic, penempatan router, serta kestabilan koneksi setelah instalasi.]",
        en: "[Placeholder sample review: Reserved for a real residential client experience covering fiber cabling neatness, router placement, and connection stability after installation.]"
      }
    },
    {
      id: "t2",
      isPlaceholder: true,
      verified: false,
      rating: null,
      reviewDate: null,
      initials: "KB",
      variant: "compact-slot",
      focusTag: {
        id: "Contoh Fokus: Konfigurasi MikroTik & LAN",
        en: "Sample Focus: MikroTik & LAN Configuration"
      },
      customerName: {
        id: "[Contoh Ulasan — Klien Kantor / UMKM]",
        en: "[Sample Review — Office / SME Client]"
      },
      serviceType: {
        id: "Konfigurasi Jaringan MikroTik & LAN",
        en: "MikroTik & LAN Network Configuration"
      },
      quote: {
        id: "[Contoh ulasan placeholder: Slot ini disiapkan untuk ulasan asli klien kantor mengenai pembagian bandwidth, segmentasi jaringan, serta komunikasi teknisi selama pengerjaan.]",
        en: "[Placeholder sample review: Reserved for a real office client review covering bandwidth allocation, network segmentation, and technician communication during setup.]"
      }
    },
    {
      id: "t3",
      isPlaceholder: true,
      verified: false,
      rating: null,
      reviewDate: null,
      initials: "KP",
      variant: "compact-slot",
      focusTag: {
        id: "Contoh Fokus: Dukungan Provider & Ketepatan",
        en: "Sample Focus: Provider Onboarding & Timeliness"
      },
      customerName: {
        id: "[Contoh Ulasan — Klien Pemasangan Baru]",
        en: "[Sample Review — New Onboarding Client]"
      },
      serviceType: {
        id: "Dukungan Provider Internet",
        en: "Internet Provider Support"
      },
      quote: {
        id: "[Contoh ulasan placeholder: Slot ini disiapkan untuk ulasan asli pelanggan terkait pengecekan cakupan area, ketepatan jadwal pemasangan, dan pendampingan perangkat awal.]",
        en: "[Placeholder sample review: Reserved for a real client review covering area coverage checks, installation punctuality, and initial hardware onboarding.]"
      }
    },
    {
      id: "t4",
      isPlaceholder: true,
      verified: false,
      rating: null,
      reviewDate: null,
      initials: "KM",
      variant: "featured-slot",
      focusTag: {
        id: "Contoh Fokus: Penanganan Gangguan & Purna Jual",
        en: "Sample Focus: Troubleshooting & After-Care"
      },
      customerName: {
        id: "[Contoh Ulasan — Klien Pemeliharaan]",
        en: "[Sample Review — Maintenance Client]"
      },
      serviceType: {
        id: "Maintenance & Troubleshooting Jaringan",
        en: "Network Maintenance & Troubleshooting"
      },
      quote: {
        id: "[Contoh ulasan placeholder: Slot ini disiapkan untuk testimoni asli pelanggan mengenai kecepatan diagnosis gangguan, perapian jalur kabel, serta pelayanan purna instalasi.]",
        en: "[Placeholder sample review: Reserved for a real client review covering fault diagnosis speed, cable tidying, and post-installation technical support.]"
      }
    }
  ]
};

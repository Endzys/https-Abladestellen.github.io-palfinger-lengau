const data = [
  {
    "Abladestelle": "PEQ",
    "PVB": "PVB510",
    "Kurztext": "PEC-Rüstarbeitsplatz",
    "Haltestelle": "PEQ-Container (außen)"
  },
  {
    "Abladestelle": "PVB002",
    "PVB": "PVB002",
    "Kurztext": "Bausätze rüsten Lager",
    "Haltestelle": "PEQ-Container (außen)"
  },
  {
    "Abladestelle": "PVB003",
    "PVB": null,
    "Kurztext": "Dichtsatz / Bausatz",
    "Haltestelle": "Halle 7 Verpackung"
  },
  {
    "Abladestelle": "PVB004",
    "PVB": null,
    "Kurztext": "ETC Programmierung",
    "Haltestelle": "H8/2"
  },
  {
    "Abladestelle": "PVB005",
    "PVB": null,
    "Kurztext": "Kundendienst Halle 8",
    "Haltestelle": null
  },
  {
    "Abladestelle": "PVB006",
    "PVB": null,
    "Kurztext": "ETC First Fill Kits",
    "Haltestelle": "Bausatzplatz"
  },
  {
    "Abladestelle": "PVB140",
    "PVB": "PVB100",
    "Kurztext": "Serva / FRC",
    "Haltestelle": "H10"
  },
  {
    "Abladestelle": "PVB100-190",
    "PVB": "PVB110",
    "Kurztext": "Zylinderrohrfertigung",
    "Haltestelle": null
  },
  {
    "Abladestelle": "PVB100-190",
    "PVB": "PVB120",
    "Kurztext": "Kolbenstangenfertigung",
    "Haltestelle": null
  },
  {
    "Abladestelle": "PVB100-190",
    "PVB": "PVB130",
    "Kurztext": "Kleinteilefertigung, Sägen",
    "Haltestelle": null
  },
  {
    "Abladestelle": "PVB200",
    "PVB": "PVB200",
    "Kurztext": "Komponenten-Schubarme",
    "Haltestelle": "H10"
  },
  {
    "Abladestelle": "PVB230",
    "PVB": null,
    "Kurztext": "Stahlbau",
    "Haltestelle": "H10"
  },
  {
    "Abladestelle": "PVB2020",
    "PVB": null,
    "Kurztext": "Stahlbau / Rohmateriallager",
    "Haltestelle": "H10"
  },
  {
    "Abladestelle": "PVB2030",
    "PVB": null,
    "Kurztext": "Stahlbau / Schweißdraht Notlager",
    "Haltestelle": "H10/2"
  },
  {
    "Abladestelle": "PVB300",
    "PVB": "PVB300",
    "Kurztext": "vor Lackieranlage; CL9-LA",
    "Haltestelle": "H13"
  },
  {
    "Abladestelle": "PVB301",
    "PVB": "PVB301",
    "Kurztext": "nach Lackieranlage",
    "Haltestelle": "H13"
  },
  {
    "Abladestelle": "PVB305",
    "PVB": "PAELG_305",
    "Kurztext": "Kanban PAELG",
    "Haltestelle": "H13"
  },
  {
    "Abladestelle": "PVB305",
    "PVB": "PVB305",
    "Kurztext": "KANBAN KVBPAELG",
    "Haltestelle": "H13"
  },
  {
    "Abladestelle": "PVB306",
    "PVB": "PAELG_306",
    "Kurztext": "Kanban PAELG",
    "Haltestelle": "H13"
  },
  {
    "Abladestelle": "PVB306",
    "PVB": "PVB306",
    "Kurztext": "KANBAN KVBPAELG_2",
    "Haltestelle": "H13"
  },
  {
    "Abladestelle": "PVB310",
    "PVB": "PVB310",
    "Kurztext": "Schlauchmontage CL9-S",
    "Haltestelle": "H3"
  },
  {
    "Abladestelle": "PVB311",
    "PVB": "PVB311",
    "Kurztext": "Rohrbiegereich CL9-L3",
    "Haltestelle": "H5L"
  },
  {
    "Abladestelle": "PVB319",
    "PVB": "PNED2_319",
    "Kurztext": "Kanban PNED2",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB319",
    "PVB": "PVB319",
    "Kurztext": "PNED2, SZ-Montage Halle 3",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB320",
    "PVB": "CL2-SZ_320",
    "Kurztext": "CL2-SZ",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB320",
    "PVB": "PVB320",
    "Kurztext": "CL2-SZ, SZ-Montage Halle 3",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB321",
    "PVB": "PMED2_321",
    "Kurztext": "Kanban PMED2",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB321",
    "PVB": "PVB321",
    "Kurztext": "PMED2, SZ-Montage Halle 3",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB322",
    "PVB": "PSED2_322",
    "Kurztext": "Kanban PSED2",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB322",
    "PVB": "PVB322",
    "Kurztext": "PSED2, SZ-Montage Halle 3",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB323",
    "PVB": "PMSA1_323",
    "Kurztext": "Kanban PMSA1 Sechskant",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB323",
    "PVB": "PVB323",
    "Kurztext": "PMSA1, SA-Montage Halle 3",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB324",
    "PVB": "PMEBV_324",
    "Kurztext": "Kanban PMEBV",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB324",
    "PVB": "PSED1_342",
    "Kurztext": "Kanban PSED1",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB324",
    "PVB": "PVB324",
    "Kurztext": "PMEBV, PJ-Montage Halle 3",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB325",
    "PVB": "PVB325",
    "Kurztext": "PME-T T-Kran Montage Halle 3",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB326",
    "PVB": "PVB326",
    "Kurztext": "CL9-D, Omaha & PW Montage Halle 3",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB327",
    "PVB": "PVB327",
    "Kurztext": "Montage KA, SA,  SZ:  ETC, Railw. CL3,4",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB330",
    "PVB": "PVB330",
    "Kurztext": "PPE, Prüfstand Halle 6",
    "Haltestelle": "H18"
  },
  {
    "Abladestelle": "PVB331",
    "PVB": "PVB331",
    "Kurztext": "PME-C, C-Platz Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB332",
    "PVB": "PVB332",
    "Kurztext": "PMF, Lackfinish Halle 8",
    "Haltestelle": "H18"
  },
  {
    "Abladestelle": "PVB333",
    "PVB": "PMSA1_333",
    "Kurztext": "Kanban PMSA1 P-Profil",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB333",
    "PVB": "PVB333",
    "Kurztext": "KANBAN KVBD1CL5_2",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB339",
    "PVB": "PNED1_339",
    "Kurztext": "Kanban PNED1",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB339",
    "PVB": "PVB339",
    "Kurztext": "KANBAN KVBD1CL3_1",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB340",
    "PVB": "CL2-SA_340",
    "Kurztext": "CL2-SA",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB340",
    "PVB": "PVB340",
    "Kurztext": "KANBAN KVBD1CL2L1",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB341",
    "PVB": "PMED1_341",
    "Kurztext": "Kanban PMED1",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB341",
    "PVB": "PVB341",
    "Kurztext": "KANBAN KVBD1CL3_2",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB342",
    "PVB": "PVB342",
    "Kurztext": "KANBAN KVBD1CL4_1",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB343",
    "PVB": "PVB343",
    "Kurztext": "KANBAN KVBJIC_3",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB353",
    "PVB": "PME-T_353",
    "Kurztext": "Kanban PME-T",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB353",
    "PVB": "PVB353",
    "Kurztext": "KANBAN KVBT2003",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB370",
    "PVB": "PVB370",
    "Kurztext": "KANBAN KVBD1CL5_2 nur MFA",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "PVB400",
    "PVB": "PVB400",
    "Kurztext": "PVM-H, Kleinteile Montage Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB400",
    "PVB": "PVM-H_400",
    "Kurztext": "Kanban PVM-H",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB401",
    "PVB": "CL5VG_401",
    "Kurztext": "Kanban CL5VG",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB401",
    "PVB": "PVB401",
    "Kurztext": "CL5VG, Vormontage Endloskrane Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB402",
    "PVB": "PME-B_402",
    "Kurztext": "Kanban PME-B",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB402",
    "PVB": "PVB402",
    "Kurztext": "KANBAN KVBB2",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB403",
    "PVB": "PME-B_403",
    "Kurztext": "Kanban PME-B",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB403",
    "PVB": "PVB403",
    "Kurztext": "PME-B, B-Platz Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB404",
    "PVB": "PME-E3_404",
    "Kurztext": "Kanban PME-E3",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB404",
    "PVB": "PVB404",
    "Kurztext": "PME-E3, E-Platz Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB405",
    "PVB": "PVB405",
    "Kurztext": "Endmontage Cluster 3; CL3-G",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB406",
    "PVB": "PME-G1_406",
    "Kurztext": "Kanban G1 - Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB406",
    "PVB": "PVB406",
    "Kurztext": "PME-G1, G-Linie 1 Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB407",
    "PVB": "PVB407",
    "Kurztext": "Endmontage Cluster 4 CL4-E",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB408",
    "PVB": "PVB408",
    "Kurztext": "Endmontage Cluster 4 CL4-G",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB409",
    "PVB": "PVB409",
    "Kurztext": "PVB für Ersatzteile",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB410",
    "PVB": "PVB410",
    "Kurztext": "Steuerschieber, Ventile;    CL9-US",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB411",
    "PVB": "PVB411",
    "Kurztext": "CL5-E1, E-Linie 1 Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB412",
    "PVB": "PME-E1_412",
    "Kurztext": "Kanban PME-E1",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB412",
    "PVB": "PVB412",
    "Kurztext": "PME-E1, E-Linie 1 Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB413",
    "PVB": "PME-E2_413",
    "Kurztext": "Kanban PME-E2",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB413",
    "PVB": "PVB413",
    "Kurztext": "PME-E2, E-Linie 1 Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB420",
    "PVB": "PME-HEL420",
    "Kurztext": "Kanban PME-HEL",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB420",
    "PVB": "PVB420",
    "Kurztext": "PME-HEL, Elektriker Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB421",
    "PVB": "PVB421",
    "Kurztext": "Elektromaterial;   CL4EL",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB422",
    "PVB": "PVB422",
    "Kurztext": "PME-VEL, Vormontage Elektriker Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB429",
    "PVB": "PVB429",
    "Kurztext": "Vormontage Endloskrangrundgestell",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB430",
    "PVB": "PMH_430",
    "Kurztext": "Kanban PMH",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB430",
    "PVB": "PVB430",
    "Kurztext": "PMH, Seilwinden Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB431",
    "PVB": "PME-G0_431",
    "Kurztext": "Kanban G0 - Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB431",
    "PVB": "PVB431",
    "Kurztext": "PME-G0, G-Linie 0 Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB432",
    "PVB": "PVB432",
    "Kurztext": "PME-KSC, Schiebervormontage Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB433",
    "PVB": "PVB433",
    "Kurztext": "PVM-REX, Schiebermontage Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB433",
    "PVB": "PVMREX_433",
    "Kurztext": "Kanban PVMREX",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB434",
    "PVB": "PVB434",
    "Kurztext": "Vormontage Kleinteile",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB440",
    "PVB": "PVB440",
    "Kurztext": "Kleinteile Montage",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB444",
    "PVB": "PVB444",
    "Kurztext": "Sondermontage / Stüli-Kontrolle",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB450",
    "PVB": "PVB450",
    "Kurztext": "Umbau-Kräne Deutschland",
    "Haltestelle": "Renzl Franz"
  },
  {
    "Abladestelle": "PVB460",
    "PVB": "PVB460",
    "Kurztext": "PVM-ÖLK, Ölkühler Vormontage Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB461",
    "PVB": "PME-G2_461",
    "Kurztext": "Kanban G2 - Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB461",
    "PVB": "PVB461",
    "Kurztext": "PME-G2, G-Linie 2 Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB462",
    "PVB": "PME-G3_462",
    "Kurztext": "Kanban G3 - Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB462",
    "PVB": "PVB462",
    "Kurztext": "PME-G3, G-Linie 3 Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB463",
    "PVB": "PME-G4_463",
    "Kurztext": "Kanban G4 - Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB463",
    "PVB": "PVB463",
    "Kurztext": "PME-G4, G-Linie 4 Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB464",
    "PVB": "PME-G5_464",
    "Kurztext": "Kanban G5 - Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB464",
    "PVB": "PVB464",
    "Kurztext": "PME-G5, G-Linie 5 Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB465",
    "PVB": "PME-G6_465",
    "Kurztext": "Kanban G6 - Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB465",
    "PVB": "PVB465",
    "Kurztext": "PME-G6, G-Linie 6 Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB466",
    "PVB": "PVB466",
    "Kurztext": "Montage Hochstand, Schlauchtrommel, Seiw",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB467",
    "PVB": "PVB467",
    "Kurztext": "PVM-DV, PVM-T, PVM-I, PME-G8",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB467",
    "PVB": "PVM-DV_467",
    "Kurztext": "Kanban PVM-DV",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB470",
    "PVB": "PVB470",
    "Kurztext": "KANBAN KVBJIC",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB480",
    "PVB": "PVB480",
    "Kurztext": "KOO-H4, CCM Team Puma Halle 4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "PVB500",
    "PVB": "PVB500",
    "Kurztext": "Fremdbearbeitung",
    "Haltestelle": "Duben / Gierbl"
  },
  {
    "Abladestelle": "PVB600",
    "PVB": "PVB600",
    "Kurztext": "Verpackungsbereich Team Harley",
    "Haltestelle": "Verpackung"
  },
  {
    "Abladestelle": "PVB700",
    "PVB": "PVB700",
    "Kurztext": "Endmontage Ladebordwand",
    "Haltestelle": null
  },
  {
    "Abladestelle": "PVB750",
    "PVB": "PVB750",
    "Kurztext": "Ruesten Material LBW Versand",
    "Haltestelle": null
  },
  {
    "Abladestelle": "PVB800",
    "PVB": "PVB800",
    "Kurztext": "CL05 Schweissplatz Vorfertigung",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB801",
    "PVB": "PVB801",
    "Kurztext": "CL05 Vormontage Steuerschieber",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB802",
    "PVB": "PVB802",
    "Kurztext": "CL05 Vormontagen",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB803",
    "PVB": "CL5BG_803",
    "Kurztext": "Kanban CL5BG",
    "Haltestelle": "H8"
  },
  {
    "Abladestelle": "PVB803",
    "PVB": "PVB803",
    "Kurztext": "CL5BG, Baugruppenmontage Halle 5",
    "Haltestelle": "H8"
  },
  {
    "Abladestelle": "PVB804",
    "PVB": "CL5-E_804",
    "Kurztext": "Kanban CL5-E",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB804",
    "PVB": "PVB804",
    "Kurztext": "CL5-E, Lastarm Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB805",
    "PVB": "PVB805",
    "Kurztext": "CL05  Vormontage Lastarm",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB806",
    "PVB": "CL5VG1_806",
    "Kurztext": "Kanban CL5VG1",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB806",
    "PVB": "PVB806",
    "Kurztext": "CL5VG1, Vormontage GG Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB807",
    "PVB": "PVB807",
    "Kurztext": "CL5-G, Grundgestell Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB808",
    "PVB": "CL5EL_808",
    "Kurztext": "Kanban CL5EL",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB808",
    "PVB": "PVB808",
    "Kurztext": "CL5EL, PVM-AK, Elektriker Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB809",
    "PVB": "PVB809",
    "Kurztext": "CL05  C-Platz",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB810",
    "PVB": "PVB810",
    "Kurztext": "CL5PR, Prüfstand Cluster 5 Halle 6",
    "Haltestelle": "H18"
  },
  {
    "Abladestelle": "PVB811",
    "PVB": "PVB811",
    "Kurztext": "CL05  Endfinish Cluster 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB812",
    "PVB": "PVB812",
    "Kurztext": "CL05  Sonder-Montage TC bei CL5-G",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB813",
    "PVB": "PVB813",
    "Kurztext": "CL05  Sonder-Montage TC bei CL5PR",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB814",
    "PVB": "CL5PJ_814",
    "Kurztext": "Kanban CL5PJ",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB814",
    "PVB": "PVB814",
    "Kurztext": "CL5PJ, Fly-Jib Montage Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB817",
    "PVB": "CL5-G_817",
    "Kurztext": "Kanban CL5-G",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB817",
    "PVB": "PVB817",
    "Kurztext": "KANBAN KVBGCL5_1",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB820",
    "PVB": "CL5PR_820",
    "Kurztext": "Kanban CL5PR",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB820",
    "PVB": "PVB820",
    "Kurztext": "KANBAN KVBPRUEFCL5",
    "Haltestelle": "H18"
  },
  {
    "Abladestelle": "PVB821",
    "PVB": "PPE_821",
    "Kurztext": "Kanban PPE",
    "Haltestelle": "H18"
  },
  {
    "Abladestelle": "PVB821",
    "PVB": "PVB821",
    "Kurztext": "KANBAN KVBPRUEF2",
    "Haltestelle": "H18"
  },
  {
    "Abladestelle": "PVB822",
    "PVB": "PPE_822",
    "Kurztext": "Kanban PPE",
    "Haltestelle": "H18"
  },
  {
    "Abladestelle": "PVB822",
    "PVB": "PVB822",
    "Kurztext": "KANBAN KVBPRUEF1",
    "Haltestelle": "H18"
  },
  {
    "Abladestelle": "PVB900",
    "PVB": "PVB900",
    "Kurztext": "CL5-E, Lastarm Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB901",
    "PVB": "PVB901",
    "Kurztext": "CL5VG1, Vormontage GG Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB902",
    "PVB": "PVB902",
    "Kurztext": "CL5-G, Grundgestell Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB903",
    "PVB": "PVB903",
    "Kurztext": "CL5PJ, Fly-Jib Montage Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "PVB904",
    "PVB": null,
    "Kurztext": "CL5PJ, Fly-Jib Montage Halle 5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "SGA2003",
    "PVB": null,
    "Kurztext": "Halle3",
    "Haltestelle": "H6"
  },
  {
    "Abladestelle": "SGA2004",
    "PVB": null,
    "Kurztext": "Halle4",
    "Haltestelle": "H2"
  },
  {
    "Abladestelle": "SGA2058",
    "PVB": null,
    "Kurztext": "Halle5",
    "Haltestelle": "H4"
  },
  {
    "Abladestelle": "SGA2052",
    "PVB": null,
    "Kurztext": "Halle8",
    "Haltestelle": "H8"
  },
  {
    "Abladestelle": "SGA2059",
    "PVB": null,
    "Kurztext": "Prüfstand",
    "Haltestelle": "H18"
  },
  {
    "Abladestelle": 2000,
    "PVB": null,
    "Kurztext": "Brokerwerk",
    "Haltestelle": "Brokerwerk"
  },
  {
    "Abladestelle": 2001,
    "PVB": null,
    "Kurztext": "Kanban CCS ",
    "Haltestelle": "H 10"
  },
  {
    "Abladestelle": 2002,
    "PVB": null,
    "Kurztext": "Rohmaterial FRG",
    "Haltestelle": "H 10"
  },
  {
    "Abladestelle": "2003 (unlackierte Teile)",
    "PVB": null,
    "Kurztext": "Kanban CCVortage",
    "Haltestelle": "KTL"
  },
  {
    "Abladestelle": 2003,
    "PVB": null,
    "Kurztext": "Kanban CCVortage",
    "Haltestelle": "H 6"
  },
  {
    "Abladestelle": 2004,
    "PVB": null,
    "Kurztext": "Kanban CCMontage",
    "Haltestelle": "H 2"
  },
  {
    "Abladestelle": 2007,
    "PVB": null,
    "Kurztext": "Rohmaterial Hydraulikschlauch",
    "Haltestelle": "H 3"
  },
  {
    "Abladestelle": 2019,
    "PVB": null,
    "Kurztext": "CSST",
    "Haltestelle": "H 10"
  },
  {
    "Abladestelle": 2024,
    "PVB": null,
    "Kurztext": "Knickarme",
    "Haltestelle": "H 10"
  },
  {
    "Abladestelle": 2025,
    "PVB": null,
    "Kurztext": "E-Teile",
    "Haltestelle": "H 5 - L"
  },
  {
    "Abladestelle": 2027,
    "PVB": null,
    "Kurztext": "HPL - Rohre",
    "Haltestelle": "H 5 - L"
  },
  {
    "Abladestelle": 2030,
    "PVB": null,
    "Kurztext": "Lackieranlage",
    "Haltestelle": "H 6"
  },
  {
    "Abladestelle": 2043,
    "PVB": null,
    "Kurztext": "EH + HLR + UP(SZ)",
    "Haltestelle": "H 6"
  },
  {
    "Abladestelle": 2050,
    "PVB": null,
    "Kurztext": "Lackieranlage",
    "Haltestelle": "H 13"
  },
  {
    "Abladestelle": 2052,
    "PVB": null,
    "Kurztext": "Halle 8",
    "Haltestelle": "H 8"
  },
  {
    "Abladestelle": 2053,
    "PVB": null,
    "Kurztext": "Endmontage",
    "Haltestelle": "H 2"
  },
  {
    "Abladestelle": 2056,
    "PVB": null,
    "Kurztext": "Seilwinde",
    "Haltestelle": "H 2"
  },
  {
    "Abladestelle": 2058,
    "PVB": null,
    "Kurztext": "Cluster 5 - Fly - Jib",
    "Haltestelle": "H 4"
  },
  {
    "Abladestelle": 2059,
    "PVB": null,
    "Kurztext": "Prüfstand Halle 6",
    "Haltestelle": "H 18"
  },
  {
    "Abladestelle": 2060,
    "PVB": null,
    "Kurztext": "CL5 Außenbereich",
    "Haltestelle": "H 4"
  },
  {
    "Abladestelle": 2070,
    "PVB": null,
    "Kurztext": "Bausätze",
    "Haltestelle": "Heribert"
  },
  {
    "Abladestelle": 3005,
    "PVB": null,
    "Kurztext": "Zubehör - Renzl ",
    "Haltestelle": 3005
  },
  {
    "Abladestelle": 3010,
    "PVB": null,
    "Kurztext": "Versand",
    "Haltestelle": "Versand"
  },
  {
    "Abladestelle": 4000,
    "PVB": null,
    "Kurztext": "Versand",
    "Haltestelle": "Versand"
  },
  {
    "Abladestelle": "5000 - Zylinder",
    "PVB": null,
    "Kurztext": "Bulgarien",
    "Haltestelle": "Bulgarienplatz"
  },
  {
    "Abladestelle": 5000,
    "PVB": null,
    "Kurztext": "QS - Sperrlager - Montage",
    "Haltestelle": "Polt Gerhard anrufen"
  },
  {
    "Abladestelle": 5001,
    "PVB": null,
    "Kurztext": "KTL - Qualitätssicherung",
    "Haltestelle": "KTL - QS"
  },
  {
    "Abladestelle": 5002,
    "PVB": null,
    "Kurztext": "QS - Lager - CCST",
    "Haltestelle": "H 10/2"
  },
  {
    "Abladestelle": 5003,
    "PVB": null,
    "Kurztext": "QS - Schläuche",
    "Haltestelle": "H 3"
  },
  {
    "Abladestelle": 5004,
    "PVB": null,
    "Kurztext": "QS",
    "Haltestelle": "QS - Kreiseder"
  },
  {
    "Abladestelle": 5005,
    "PVB": null,
    "Kurztext": "QS - Sperrlager",
    "Haltestelle": "QS - Schober/Gressl"
  },
  {
    "Abladestelle": 5007,
    "PVB": null,
    "Kurztext": "QS - Sperrlager",
    "Haltestelle": "H 2 - QS"
  },
  {
    "Abladestelle": 5009,
    "PVB": null,
    "Kurztext": "Bausatz Platz",
    "Haltestelle": 5009
  },
  {
    "Abladestelle": 5010,
    "PVB": null,
    "Kurztext": "QS E-Bausätze",
    "Haltestelle": "Lettner Johannes"
  },
  {
    "Abladestelle": 5010,
    "PVB": null,
    "Kurztext": "KKC Teile",
    "Haltestelle": "H10/2"
  },
  {
    "Abladestelle": 5011,
    "PVB": null,
    "Kurztext": "QS Höckner Daniel",
    "Haltestelle": "QS Höckner Daniel"
  },
  {
    "Abladestelle": 5104,
    "PVB": null,
    "Kurztext": "QS - Sperrlager",
    "Haltestelle": "Gallhammer"
  },
  {
    "Abladestelle": 6000,
    "PVB": null,
    "Kurztext": "Rohmaterial",
    "Haltestelle": "H17"
  },
  {
    "Abladestelle": "Pichorner Cluster 3 + 4",
    "PVB": null,
    "Kurztext": null,
    "Haltestelle": "H18"
  },
  {
    "Abladestelle": 162350,
    "PVB": null,
    "Kurztext": "KTL - Stiege",
    "Haltestelle": "KTL"
  },
  {
    "Abladestelle": 162351,
    "PVB": null,
    "Kurztext": "KTL - Stiege",
    "Haltestelle": "KTL"
  },
  {
    "Abladestelle": 162385,
    "PVB": null,
    "Kurztext": "Finish",
    "Haltestelle": "H 8"
  },
  {
    "Abladestelle": 1202131022,
    "PVB": null,
    "Kurztext": "Verpackung",
    "Haltestelle": "Verpackung"
  },
  {
    "Abladestelle": 1202131020,
    "PVB": null,
    "Kurztext": "Warenübernahme",
    "Haltestelle": "Fischer Ralph fragen"
  },
  {
    "Abladestelle": "C - Platz",
    "PVB": null,
    "Kurztext": null,
    "Haltestelle": "C - Platz"
  },
  {
    "Abladestelle": "PVB 422",
    "PVB": null,
    "Kurztext": null,
    "Haltestelle": "H 2 - PVB 422"
  },
  {
    "Abladestelle": ".001 (Werk AT02)",
    "PVB": null,
    "Kurztext": "GESAMT",
    "Haltestelle": "AZF 1"
  },
  {
    "Abladestelle": ".001  (Werk 0601)",
    "PVB": null,
    "Kurztext": null,
    "Haltestelle": "Besteller fragen"
  },
  {
    "Abladestelle": ".003",
    "PVB": null,
    "Kurztext": "Dichtsätze",
    "Haltestelle": "003 in Halle 7A"
  },
  {
    "Abladestelle": ".003",
    "PVB": null,
    "Kurztext": "Seilwinden (von Pichorner)",
    "Haltestelle": "Renzl / Kranzubehör"
  },
  {
    "Abladestelle": ".004  (Werk AT02)",
    "PVB": null,
    "Kurztext": "Palfinger Kasern in Salzburg",
    "Haltestelle": "Kasern"
  },
  {
    "Abladestelle": ".004  (Werk 0601)",
    "PVB": null,
    "Kurztext": "Instandhaltung",
    "Haltestelle": "H 11"
  },
  {
    "Abladestelle": ".005",
    "PVB": null,
    "Kurztext": "PEC (Klooz/Gruber/Apfelthaler)",
    "Haltestelle": ".005"
  },
  {
    "Abladestelle": ".006",
    "PVB": null,
    "Kurztext": "Instandhaltung",
    "Haltestelle": "H 11"
  },
  {
    "Abladestelle": ".020/021/022/023/024/027/075",
    "PVB": null,
    "Kurztext": "Stahlbau",
    "Haltestelle": "H10"
  },
  {
    "Abladestelle": ".040",
    "PVB": null,
    "Kurztext": "Endmontage",
    "Haltestelle": "H 2"
  },
  {
    "Abladestelle": ".041",
    "PVB": null,
    "Kurztext": "Ausbildungszentrum",
    "Haltestelle": "H 2"
  },
  {
    "Abladestelle": ".043",
    "PVB": null,
    "Kurztext": "Seilwinde",
    "Haltestelle": "H 2"
  },
  {
    "Abladestelle": ".044",
    "PVB": null,
    "Kurztext": "999-999-99",
    "Haltestelle": "H 2"
  },
  {
    "Abladestelle": ".050",
    "PVB": null,
    "Kurztext": "LA - MONTCL5",
    "Haltestelle": "H 4"
  },
  {
    "Abladestelle": ".051/052",
    "PVB": null,
    "Kurztext": "Cluster 5",
    "Haltestelle": "H 4"
  },
  {
    "Abladestelle": ".070 Kardex",
    "PVB": null,
    "Kurztext": "Stahlbau",
    "Haltestelle": "H 10"
  },
  {
    "Abladestelle": ".075 Kardex",
    "PVB": null,
    "Kurztext": "Stahlbau",
    "Haltestelle": "H 10"
  },
  {
    "Abladestelle": ".080 - .085",
    "PVB": null,
    "Kurztext": "Lager",
    "Haltestelle": "H 7E"
  },
  {
    "Abladestelle": "KIT",
    "PVB": null,
    "Kurztext": "Halle 4",
    "Haltestelle": "H 2"
  },
  {
    "Abladestelle": ".0650",
    "PVB": null,
    "Kurztext": "Brokerwerk",
    "Haltestelle": "E - Broker"
  },
  {
    "Abladestelle": ".0680",
    "PVB": null,
    "Kurztext": "MCC Halle 5",
    "Haltestelle": "H 17"
  },
  {
    "Abladestelle": "Hartmann Werner",
    "PVB": null,
    "Kurztext": "Garantie Abteilung",
    "Haltestelle": "H 1"
  },
  {
    "Abladestelle": "Sandstrahlanlage",
    "PVB": null,
    "Kurztext": "Sandstrahlanlage",
    "Haltestelle": "H 9"
  },
  {
    "Abladestelle": "APPA - Prüfstand",
    "PVB": null,
    "Kurztext": "APPA - Prüfstand",
    "Haltestelle": "H 8"
  },
  {
    "Abladestelle": "EAZ",
    "PVB": null,
    "Kurztext": "Elektriches Analyse Zentrum",
    "Haltestelle": "H 8/2"
  },
  {
    "Abladestelle": "Ausbildungszentrum",
    "PVB": null,
    "Kurztext": "Ausbildungszentrum",
    "Haltestelle": "ABZ"
  }
];
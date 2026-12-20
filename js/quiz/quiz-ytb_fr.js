const data = [
  { url: "https://www.youtube.com/channel/UCWeg2Pkate69NFdBeuRFTAw", nom: "SQUEEZIE", image: "googleusercontent.com/ytc/AIdro_mPZvx-xk6pbAYdC7G8jUZzgCNDDTg1ZfF0_Lwd8UpJT4M=s120" },
  { url: "https://www.youtube.com/@cyprien", nom: "Cyprien", image: "googleusercontent.com/ytc/AIdro_kKiE1Vpd2RZMv057AzKdHBtqkL7ksZhZ4Huwfbr9ngUyU=s120" },
  { url: "https://www.youtube.com/@123Lunatic", nom: "123Lunatic", image: "googleusercontent.com/djX7sZsgcse9xlnBmIN1gU_uiEDG54Yn-BUmQJlYgD-ysUeaiiUivcxtlIrSBu06hjZZxVB7ng=s120" },
  { url: "https://www.youtube.com/@Xem", nom: "Xem", image: "googleusercontent.com/28HPO_o3P0BCSD1nFubsbWdf6h2aGgiuBIPwQN3N_aBu162rnzJutN25NfD9xseh-EzIv266=s120" },
  { url: "https://www.youtube.com/@AbsolVideos", nom: "Absol Vidéos", image: "googleusercontent.com/UmSkbkVW7350xE6F4OeSZCDcgvdk_Q7bZc40UdK03h-K1Z251VUaWR6XqHPOqtGt0KQw6Vrv=s120" },
  { url: "https://www.youtube.com/@AF5", nom: "AF5", image: "googleusercontent.com/iEXOq3uyZwO3jSrntoeNWd0ZH5SSZYDWIOcqXs5FygIkN1tOfNc-cOfnSl24BHttj5bmdYdHeA=s120" },
  { url: "https://www.youtube.com/@Agenlgar", nom: "Agentgb", image: "googleusercontent.com/ytc/AIdro_muzUTSKUouVvMpZfy7TbHYZamiLhpIhzrUaIHYZ_mntcM=s120" },
  { url: "https://www.youtube.com/@alexandrecalvez", nom: "Alexandre Calvez", image: "googleusercontent.com/_AKAECiWGEFkX0aVGSsQRgukPJQp9zInUNCNHcFRrm5p5Lrrvzqc7PWXYNVSm_Ijkj5sZonehA=s120" },
  { url: "https://www.youtube.com/@AlexclickReplay", nom: "Alexclick", image: "googleusercontent.com/pV1IzrvA6AUCD4XxiwAn2Ki942TeL73cqHpJGMuQ9IY_puU5KntEWlNLaN8aVrYsWPjlADWs=s120" },
  { url: "https://www.youtube.com/@Aminematue", nom: "Aminematue", image: "googleusercontent.com/CP-ySEpsgzL1t4YnglS3JwI-TTzgTsi3axHv7ovF6aKgChY7f8Ln8CzXuoQBEmC_WH3u1nImXA=s120" },
  { url: "https://www.youtube.com/@Amixem", nom: "Amixem", image: "ggpht.com/mkxR4YNTUBJAjuq020488wM8yHSCZ4Kwn0etJyYyGTL86LnEiIzu5uhw8EwmPpRxavKYXyQ4Hmk=s300" },
  { url: "https://www.youtube.com/@SoAndyDIY", nom: "So Andy", image: "googleusercontent.com/ytc/AIdro_nNyfJPKT7UoxGGmvjnc0Ws24hOrk57vtj-152b3des_dc=s120" },
  { url: "https://www.youtube.com/@ArmTheBiitch", nom: "Arm'", image: "googleusercontent.com/ytc/AIdro_lLwM2o5YDdvBtbWx9gYX7vcDSu_GUwxSlt0GO0iQCM20c=s120" },
  { url: "https://www.youtube.com/@AscunsYoutube", nom: "Ascuns", image: "googleusercontent.com/ytc/AIdro_mLvB4J4b8q8OscSFbvWnwpJdOV6Ogg51GCkDlqxD1F68Y=s120" },
  { url: "https://www.youtube.com/@As2piK_YT", nom: "As2piK", image: "googleusercontent.com/ytc/AIdro_ky-3zk61Ki5LbeKX5Mjxrz2VTqKIAXr5CAaJTpHFOlTd0=s120" },
  { url: "https://www.youtube.com/c/Ast%C3%A9rionlebon", nom: "Astérion", image: "googleusercontent.com/bZ_SbVBaTDsmrkvA-37D0NHYC8z2v2A0GN2S89IORhDxeeuM6JY58_dsUJNvTAmi2ExU7vJWuA=s120" },
  { url: "https://www.youtube.com/@AurelienSama", nom: "Aurelien_Sama", image: "googleusercontent.com/ytc/AIdro_lm8CB1czfcbbxP8IezrCzLfdotGSs9fkGmLQTtJTG_Rx8=s120" },
  { url: "https://www.youtube.com/@AYOUB1080p", nom: "AYOUB1080p", image: "googleusercontent.com/ytc/AIdro_lkS9BY1Nv81KONMQMUSfgSRrDJDBbq-60R6QLBSz1Fsw4=s120" },
  { url: "https://www.youtube.com/@aypierre", nom: "Aypierre", image: "googleusercontent.com/AGMJOWWPfsAvYGVRF5_5ytP9kMGBGK2jgghauI-TmCgydfs7CSGt5Zyjrv4BlvompSsIhXJY4J0=s120" },
  { url: "https://www.youtube.com/@azenetmc", nom: "azenet", image: "googleusercontent.com/ytc/AIdro_n2gVZ4DO6NQUXOSC47b3a0iEcH5cFrCmd2mbS_w3uYEA=s120" },
  { url: "https://www.youtube.com/@AznDarkproduction", nom: "AznDarkproduction", image: "googleusercontent.com/ytc/AIdro_mmmbONNqxGhehE49tESthOyTzFtsKiykNObi5nKLsHEjA=s120" },
  { url: "https://www.youtube.com/@BagheraJonesLive", nom: "Baghera Jones", image: "googleusercontent.com/ytc/AIdro_n-GSNQFWPA0qzr-Oz1wf2Nk9v8BBvGiiQPJlPtEjhLESs=s120" },
  { url: "https://www.youtube.com/@Banano45", nom: "Banano", image: "googleusercontent.com/ytc/AIdro_kbd8g-jZG_KfeAkwebQrd3mWzTKeZpazBd4LoyihW9kM8=s120" },
  { url: "https://www.youtube.com/@bfacoc", nom: "BFA", image: "googleusercontent.com/ytc/AIdro_kozFP816ZhEow4JldPriHjq7HNWmxZNJLQy3PnGPZ7J6Q=s120" },
  { url: "https://www.youtube.com/@BillSilverlight", nom: "Bill Silverlight", image: "googleusercontent.com/43cnNM4_5oPAHI4cuWLLRYHkg14Az1mox5tCZ3ZWP09Jq70u2IpuKMlT_XoMty5ngjxeXFHj=s120" },
  { url: "https://www.youtube.com/@fantabobgames", nom: "Bob Lennon", image: "googleusercontent.com/ytc/AIdro_njqF-aJuJn5Y0t9BKsdwSdyWhA_yil0yTmuPOU4zle3q0=s120" },
  { url: "https://www.youtube.com/@bytell2", nom: "bytell2", image: "googleusercontent.com/7KMMWvXIgOibx_KSn0wGllAi0DBAcdIm10JgJEQTG40z1iDKByUJyx7HbpXcY_V7iGJqVIwz=s120" },
  { url: "https://www.youtube.com/@CapitaineKirk", nom: "Capitaine Kirk", image: "googleusercontent.com/ytc/AIdro_lB_zxTNDPeoMu-5yb9VpJxZR7T02LDaF_J_37gnJw7lD4=s120" },
  { url: "https://www.youtube.com/@Chelxie", nom: "Chelxie", image: "googleusercontent.com/ytc/AIdro_lcUQZ1WyO-cQ7GWPVSI6-aUvy03LpCmZIWT-drGruFdag=s120" },
  { url: "https://www.youtube.com/@Cizayoxy", nom: "Cizayoxy", image: "googleusercontent.com/ytc/AIdro_kCLGleHue9XSp_DJmuZRhEzYwmGoK8SKyJpl_PhiIaMUw=s120" },
  { url: "https://www.youtube.com/@COLASBIM", nom: "COLAS BIM", image: "googleusercontent.com/ytc/AIdro_m9QwD0VVQdir35Mghj7DPqB58Hf8b4jN4amEgY9mBsLw=s120" },
  { url: "https://www.youtube.com/@CoverGardenOfficiel", nom: "Cover Garden", image: "googleusercontent.com/ytc/AIdro_ktGtu1pBe7nSb_vWrv87AAEPTW2GpkBFub2IUoYsYvpdU=s120" },
  { url: "https://www.youtube.com/@CYRILmp4", nom: "CYRILmp4", image: "googleusercontent.com/tk7oHsJutrdeI80Zzf5jvxT3nfwX5ZR4Qx9eguHLDIHYI30mg2nhfNsbQpU9vHUE1MEN8Zcbc30=s120" },
  { url: "https://www.youtube.com/@CyrusNorth", nom: "Cyrus North", image: "googleusercontent.com/ytc/AIdro_mHAFHVIvsQA_d6FzOsUusZBnw81yEOmfl70kAaBDcGCU4=s120" },
  { url: "https://www.youtube.com/@DaniilleRusse", nom: "Daniil le Russe", image: "googleusercontent.com/ytc/AIdro_nNj7iyP4aQL_Zdlb_qgaAt6lc3pkyYfFMsiiyXLxCxN3c=s120" },
  { url: "https://www.youtube.com/@DavidLafargePokemon", nom: "DavidLafargePokemon", image: "googleusercontent.com/Ci9KRrnh-R5_xBFJ52Xwxly34QwtcsvXoZdrJSKzpuR_LwKQq5GN0GKA-r7_hraSDsHviD0W=s120" },
  { url: "https://www.youtube.com/@DEOTOONS", nom: "DEO TOONS", image: "googleusercontent.com/ytc/AIdro_n7KaapsVQDte4S-HfhNdsYW83Sk2ikhfW4o_l6JJb_tQ=s120" },
  { url: "https://www.youtube.com/@Diabl0x9", nom: "Benoît - Diablox9", image: "googleusercontent.com/uMCOWq8avyw0TmjgFXjbcKhIucrIL_Nrs9CfqT05DjMXiXtHHjWXe9Rzwoqokyp4kmCnVEV9Qg=s120" },
  { url: "https://www.youtube.com/@DidiChandouidoui", nom: "Didi", image: "googleusercontent.com/JmHOS5xfIgrRdRIA1J-4YvuQRYNAZUZ6VL3uUsQn9v1bLSqWFK0TDZ1eq5M8HelpoYZ1Csux=s120" },
  { url: "https://www.youtube.com/@DocSeven", nom: "Doc Seven", image: "googleusercontent.com/ObjZlE5C38vo0syeaQtuo-HaIZ7567CL2UlgmplDeUAsi7evzsAftQMhPVBtLq8GglTPuEV3N68=s120" },
  { url: "https://www.youtube.com/@pa.domingo", nom: "Domingo", image: "googleusercontent.com/6ni5eiKLZZKaN8fVy63KsXlV5girNU23Zb-rmFKN8AmOdVCRx9w0iXsX90LFqsRc4UqQJZMl=s120" },
  { url: "https://www.youtube.com/@DrNozman", nom: "Dr Nozman", image: "googleusercontent.com/ytc/AIdro_kP-ty6rj41GP6Sddyux8oU5DJu9DLc9feo1bQq27az7XQ=s120" },
  { url: "https://www.youtube.com/@DFG_DrFeelgood", nom: "DrFeelgood", image: "googleusercontent.com/Z5eVpCsITwREuX8A4nfNtKHn1l1k6R236boSMBLuQOCwW7bbPsQL09VtchOhQOkSzW7Nhi4nYg=s120" },
  { url: "https://www.youtube.com/@Epenser1", nom: "e-penser 2.0", image: "googleusercontent.com/AWBLQw7ycjLFeMYfEAJbn28ZMXAxoV-74SN8dLsP0fxbPWFuLg5CuXgZKV_71A4KYeqxApx9=s120" },
  { url: "https://www.youtube.com/@EnjoyPhoenix", nom: "EnjoyPhoenix - Marie Lopez", image: "googleusercontent.com/DjAWqzobxe_fTjTukM4KCC1t1RMwOnUcS2-yqbKv2ppMaV3LyDWLoSnpI7_wat9DDr51H7ilNA=s120" },
  { url: "https://www.youtube.com/@AREtoilesMC", nom: "Etoiles", image: "googleusercontent.com/ytc/AIdro_lRY24xCKT9seH0TYW6LcBbDVcFW3unpSvqA5Ps9Qsi4q0=s120" },
  { url: "https://www.youtube.com/@experimentboyTV", nom: "Experimentboy", image: "googleusercontent.com/ytc/AIdro_lSQQbIzxuUJXdx35iS9jC77lhSJ-9lGNbDWj3sQKfj5Ns=s120" },
  { url: "https://www.youtube.com/@Fildrong", nom: "Fildrong", image: "googleusercontent.com/YEy83L_NbwkKcXRmP1moUJPIVhag3iNgXqvgDZ0sgboN3IAKqSK9Fp7Q4rEG0lvTsUKqfrK5=s120" },
  { url: "https://www.youtube.com/@LeFrancoisPerusse", nom: "LeFrancoisPerusse", image: "googleusercontent.com/ytc/AIdro_nwnkxXXuDfVFcHERKBUvgdXDWQ9jR1hzHEoZVbpCfV4B4=s120" },
  { url: "https://www.youtube.com/@Frigiel", nom: "Frigiel", image: "googleusercontent.com/ytc/AIdro_kgShYZ1YzaXOBkKZVcNEIFsG0gW8f7lRBSa6Iiztcm_OE=s120" },
  { url: "https://www.youtube.com/@FastGoodCuisine", nom: "FastGoodCuisine", image: "ggpht.com/gHkSCYBk4J1lJp3C0bmoh3GDtMsUnXNZEX9IUBzL9GElxRITRJK5s8rU3DINZjEuP3vluRhYnqY=s176" },
  { url: "https://www.youtube.com/@Fuuukano", nom: "Fukano", image: "ggpht.com/ytc/AIdro_lmHGAQLAQM_Fy96eYkjRt-UrHPfq9AieQoe0LCxowwYRo=s176" },
  { url: "https://www.youtube.com/@FuriousJumper", nom: "Furious Jumper", image: "ggpht.com/BgwYoE8jVPzK2jxhgYQrO944C7LzoYMrSVMuIqolRxwLXj1W5Ani7dILP8BD0j4sH4caeR1D1w=s176" },
  { url: "https://www.youtube.com/@FuzeIII", nom: "Fuze III", image: "ggpht.com/ouC_QbObGHFr-Wf9Mg9fzZTgK-PqpE_vwI53eOy1coC4LYtYwqUDHjHXLfrraLtDPOzKzY1yGA=s176" },
  { url: "https://www.youtube.com/@Gallious", nom: "Gallious", image: "ggpht.com/ytc/AIdro_nrPbpBmduGkN0zi5Gkh6MZuALNfdho99_ef9K1WteiwRY=s176" },
  { url: "https://www.youtube.com/@GameMixTreize", nom: "GameMixTreize", image: "ggpht.com/pZj2mONpYvOvUhYNsMI2Ewtg70nLrYgngczUNh-TqY6OfmpJRbHSL7fUWz2PNA8k0blTvoWCrp4=s88" },
  { url: "https://www.youtube.com/@gillowel", nom: "Gillowel", image: "googleusercontent.com/HacyE_jjrvTorayVzvn_o5btsHf6urYFsYHEeu7fjcD_AhMmsRUyqPn_qRAKNzxrvwa2CtZGYlc=s160" },
  { url: "https://www.youtube.com/@Gotaga", nom: "GOTAGA", image: "ggpht.com/FQXhwoYYE7tmVnX54Lkp6qDgFbgSpCoTou-yRqcaxwbKRTDEwjpwjH3yFB55nK_p9MinEAvPCm8=s176" },
  { url: "https://www.youtube.com/@gregguillotin", nom: "Greg Guillotin", image: "ggpht.com/j3xlM3Ok7ggG7VyuFRBuv1nGV-uwOOvTej3XABDPiYWZdHvQ0e8CY-X9rkX1Yt3STWJILx2RIw=s176" },
  { url: "https://www.youtube.com/@Guillaume_et_Kim", nom: "Guillaume & Kim", image: "ggpht.com/ytc/AIdro_kJtYJjtZY8v5HbfdO2RDLv7-DPPMYHpMA5GnZcGQiouD4=s176" },
  { url: "https://www.youtube.com/@Guzzproductions", nom: "Guzz Productions", image: "ggpht.com/ytc/AIdro_kxHuKHznYznKkGcRkz3ZgRYbR2qkrIHmMTa0OC3je7cBQ=s176" },
  { url: "https://www.youtube.com/@HarryLafranc", nom: "HarryLafranc", image: "ggpht.com/ytc/AIdro_mRb0D0WIg9ohSWATTIwVAdaRU-8_iFrkYi-IJ1jD64yrU=s176" },
  { url: "https://www.youtube.com/@HugoDelire36", nom: "Hugo Délire", image: "ggpht.com/ytc/AIdro_n8xRZM9Uox8ILzHGmd1Zi2tapLR4y8_yMxtBaWUE29YqM=s176" },
  { url: "https://www.youtube.com/@hugodecrypteactus", nom: "HugoDécrypte - Actus du jour", image: "googleusercontent.com/doPajjcwkXA71S2WCZsvhXSGapCsp46InwN9048iQa327OXZwxXvXJCY3FnGL6BpymL4k9jATA=s160" },
  { url: "https://www.youtube.com/@iconoclaste_sp", nom: "Iconoclaste", image: "ggpht.com/bwTO48CRKFm-V1VJFmTgx8Uztuhc-HACCBJfmD8X2dDlnfZ75shZGW8lquwMoZtUj8NGsgsMOg=s176" },
  { url: "https://www.youtube.com/@inoxtag", nom: "Inoxtag", image: "ggpht.com/ytc/AIdro_nBv_ScBglsYmGLCeX8gG5E7_rC-p9M0I4hQAcEMaHjJa4=s176" },
  { url: "https://www.youtube.com/@Jeel_TV", nom: "Jeel", image: "ggpht.com/hCeaTUAf-Qa4eQyIHlXp9kfG0_JmJ8a9J17VdVTUBExdszvv3Yrf7TTTO8Gv4LW22oFvgHJ-wA=s176" },
  { url: "https://www.youtube.com/@jigme", nom: "JIGMÉ", image: "ggpht.com/K8un6QOxTiG2rjamgKaf1E8lrmUT2fRrk5qrpkzh0nYgHwUISYIt9OzcUiTBbpP6NEEKkXvHqg=s176" },
  { url: "https://www.youtube.com/@Jimmyfaitlcon", nom: "Jimmy", image: "ggpht.com/z-sW25vpFl64tfP3Mx3O9pRNoMXkVG2xlYvMASsSJcsU7W-ptpL6Kb0906J4v9B9Efpzp4YJ3A=s176" },
  { url: "https://www.youtube.com/@JirayaTV", nom: "JirayaTV", image: "ggpht.com/ytc/AIdro_nxqEdiqfIRJp9WTdTJYG_4IQfPGxc8gU9txdflboFGalw=s176" },
  { url: "https://www.youtube.com/@Joenesteam", nom: "Joenesteam", image: "ggpht.com/UhrIwkOu82CGwSNsUwTn1N32H8Ycz8oXKcK6J5q9yp6LmeOAsvD6ATa_ArHXAkDhUElrl1kioA=s176" },
  { url: "https://www.youtube.com/@joueurdugrenier", nom: "Joueur Du Grenier", image: "ggpht.com/ytc/AIdro_l5M7wAHM9QledrlSHNomrm8tV-pTAyzUiFtL7iSVFUIA=s176" },
  { url: "https://www.youtube.com/@Joyca", nom: "JOYCA", image: "ggpht.com/F5R-8dCR4OsDu1Rs_2RE20e6LUNFDJW6VemSqToit8XvdfoSj1DXJXb0Dc4aT_YEv-5TsFCF=s176" },
  { url: "https://www.youtube.com/@justriadhTV", nom: "Just Riadh", image: "ggpht.com/cnWFmF_D6H1LTzpZExnC3hO8HEtqQZlHtU6jNM6eT6-DRl-bss0i19z5m6_se4yx_KrnkqELbA=s176" },
  { url: "https://www.youtube.com/@LeKemar", nom: "Kemar", image: "ggpht.com/Xh9JEQHtgriFgfP4zJ7u63tyeN1b9QUAEl_m05PKEbbkyE7JG-1lM_dW4_AV_SuXuM4Do_fKHg=s176" },
  { url: "https://www.youtube.com/@superkevintran", nom: "Kevin Tran 陈科伟", image: "ggpht.com/MBxiH8DNeV7jiaqGqWshnuM7CFEakULP0w2R_d34lEHtT5Bj-Vvgj_0bSKu3qmq_DnDlfrhC2W8=s176" },
  { url: "https://www.youtube.com/@KhaledFreak", nom: "Khaled Freak", image: "ggpht.com/ytc/AIdro_mMxqId8PtLtShoWOFEyfoTFvUFVZpve1Uoni5AnHG0ILM=s176" }
];

const baseUrl = 'https://yt3.'
const nextBaseUrl = '-c-k-c0x00ffffff-no-rj'

window.allQuizzes = window.allQuizzes || {};
window.allQuizzes.ytb_fr = {
    name: "Logos de YouTubers français",
    layout: "gd-img",
    async generateQuizQuestions() {
        if (!window.allQuizzes.ytb_fr.image) {
            window.allQuizzes.ytb_fr.image = data;
        }
        window.quizQuestions = generateQuiz(
            window.allQuizzes.ytb_fr.image,
            {
                getQuestion: l => `Qui est-ce ?`,
                getCorrectAnswer: l => l.nom,
                getWrongPool: (list, l) => list.map(l => l.nom),
                getImage: y => `${baseUrl}${y.image}${nextBaseUrl}`
            }
        );
    }
};

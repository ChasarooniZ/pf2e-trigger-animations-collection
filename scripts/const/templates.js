export const TEMPLATES = {
  ATTACK: {
    MELEE: JSON.stringify({
      nodes: [
        {
          id: "Lk28LsCtTdkiQlEI",
          position: { x: 0, y: 205 },
          type: "animation-event",
          custom: {
            outputs: {
              ypcPlODbhw3Bq7ac: {
                id: "ypcPlODbhw3Bq7ac",
                label: "Outcome",
                slug: "path",
                isArray: false,
                type: "text",
              },
            },
          },
          inputs: { name: { value: "placeholder-trigger-names" } },
          outs: { out: { connection: "dLEibmT6y3QKZ76N:ins:in" } },
        },
        {
          type: "extract-item",
          position: { x: 266.6270584270708, y: 216.9748704766734 },
          id: "dLEibmT6y3QKZ76N",
          custom: {
            outputs: {
              Uq7e1x1vFbqTGAVi: {
                id: "Uq7e1x1vFbqTGAVi",
                input: "uuid",
                label: "UUID",
                slug: "path",
                isArray: false,
                type: "text",
              },
              NYS3GRGaJPQmcCd5: {
                id: "NYS3GRGaJPQmcCd5",
                input: "name",
                label: "Name",
                slug: "path",
                isArray: false,
                type: "text",
              },
            },
          },
          inputs: {
            input: { connection: "Lk28LsCtTdkiQlEI:outputs:item" },
          },
          outs: { out: { connection: "K23FZsU4vkvwgej3:ins:in" } },
        },
        {
          type: "file",
          inputs: {
            file: { value: "jb2a.melee_attack.02.hammer.02" },
            effect: { connection: "ylVVdB1cu7I2GlYY:outputs:effect" },
          },
          position: { x: 1699.0172976315434, y: 309.3374080676366 },
          id: "MT9smyVSpuhxIVC9",
          outs: { out: { connection: "bf7NU9JWpVUFdhMU:ins:in" } },
        },
        {
          type: "aim",
          state: "rotateTowards",
          inputs: {
            missed: { connection: "bf7NU9JWpVUFdhMU:outputs:boolean" },
            attachTo: { value: true },
            offset: { value: { x: 0, y: 0 } },
            effect: { connection: "ylVVdB1cu7I2GlYY:outputs:effect" },
          },
          position: { x: 2199.485599408954, y: 191.74785884522402 },
          id: "OvizRq7yIjap3ARb",
          outs: { out: { connection: "W2bdvCglrsTa4b84:ins:in" } },
        },
        {
          type: "massloop",
          position: { x: 510.87727814177947, y: 204.61375672504948 },
          id: "K23FZsU4vkvwgej3",
          inputs: {
            sources: { connection: "Lk28LsCtTdkiQlEI:outputs:sources" },
            targets: { connection: "Lk28LsCtTdkiQlEI:outputs:targets" },
          },
          outs: {
            outAfter: { connection: "Peja2k2unvshtZcL:ins:in" },
            out: { connection: "ylVVdB1cu7I2GlYY:ins:in" },
          },
        },
        {
          type: "list-contains",
          position: { x: 1938.3005839983325, y: 472.49213738468933 },
          id: "bf7NU9JWpVUFdhMU",
          inputs: {
            list: { connection: "ArzjMpzWfNKBSQss:outputs:list" },
            entry: { connection: "cxzi965ZSKAqj0XW:outputs:entry" },
          },
          outs: { out: { connection: "OvizRq7yIjap3ARb:ins:in" } },
          state: "boolean",
        },
        {
          type: "list-value",
          position: { x: 1668.9961211398777, y: 489.4629460520187 },
          id: "ArzjMpzWfNKBSQss",
          inputs: { entry: { value: "failure,criticalFailure" } },
        },
        {
          type: "file",
          inputs: {
            file: { value: "jb2a.melee_attack.02.hammer.01" },
            effect: { connection: "ylVVdB1cu7I2GlYY:outputs:effect" },
          },
          position: { x: 1684.9101547744003, y: 118.80169378192272 },
          id: "lmez6UcAd2uFGQlK",
          outs: { out: { connection: "bf7NU9JWpVUFdhMU:ins:in" } },
        },
        {
          type: "module-enabled",
          position: { x: 1375.133484338895, y: 133.1415264216986 },
          id: "hOFtfb94fDl5O94R",
          inputs: { module: { value: "jb2a_patreon" } },
          outs: {
            true: { connection: "lmez6UcAd2uFGQlK:ins:in" },
            false: { connection: "MT9smyVSpuhxIVC9:ins:in" },
          },
        },
        {
          type: "snd-flow",
          inputs: {
            preset: { value: "troveSound" },
            sound: { connection: "l2E5rb4G9F4TYRqa:outputs:sound" },
          },
          position: { x: 3020.734216939629, y: 185.64152642169876 },
          id: "oAzxghuMEWIzBs64",
        },
        {
          type: "play",
          position: { x: 847.879120879121, y: 469.4010989010992 },
          id: "Peja2k2unvshtZcL",
          inputs: { preload: { value: true }, local: { value: true } },
        },
        {
          inputs: {
            entry: { connection: "Lk28LsCtTdkiQlEI:outputs:ypcPlODbhw3Bq7ac" },
          },
          type: "__variable_getter__",
          position: { x: 1768.456043956044, y: 570.7344322344327 },
          id: "cxzi965ZSKAqj0XW",
        },
        {
          inputs: {
            entry: { connection: "K23FZsU4vkvwgej3:outputs:source" },
          },
          type: "__variable_getter__",
          position: { x: 2599.0393772893767, y: 68.40109890109895 },
          id: "7c7dhNhbkOrtAQCj",
        },
        {
          inputs: {
            entry: { connection: "K23FZsU4vkvwgej3:outputs:target" },
          },
          type: "__variable_getter__",
          position: { x: 2600.2893772893785, y: 108.40109890109895 },
          id: "TVQR4MGa8PhAzYl2",
        },
        {
          type: "sprite",
          inputs: {
            anchor: { value: { x: 0.4, y: 0.5 } },
            randomizeMirrorY: { value: true },
            effect: { connection: "OvizRq7yIjap3ARb:outputs:effect" },
          },
          position: { x: 2492.666666666667, y: 189.25000000000006 },
          id: "W2bdvCglrsTa4b84",
          outs: { out: { connection: "l2E5rb4G9F4TYRqa:ins:in" } },
        },
        {
          type: "ez-effect",
          position: { x: 1089, y: 113.00000000000006 },
          id: "ylVVdB1cu7I2GlYY",
          inputs: {
            rotateTowards: { connection: "i5dxFUVD5g3uKUwZ:outputs:entry" },
            target: { connection: "VSDRZrpuZ89Bh8IY:outputs:entry" },
            item: { connection: "jZPzDRM9bnJ2AcvF:outputs:entry" },
            persist: { value: false },
            scale: { value: 4 },
          },
          outs: { out: { connection: "hOFtfb94fDl5O94R:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "K23FZsU4vkvwgej3:outputs:target" },
          },
          type: "__variable_getter__",
          position: { x: 954, y: 213 },
          id: "i5dxFUVD5g3uKUwZ",
        },
        {
          inputs: {
            entry: { connection: "K23FZsU4vkvwgej3:outputs:source" },
          },
          type: "__variable_getter__",
          position: { x: 956.5, y: 174.25 },
          id: "VSDRZrpuZ89Bh8IY",
        },
        {
          type: "ez-sound",
          position: { x: 2731.583333333334, y: 191.08333333333366 },
          id: "l2E5rb4G9F4TYRqa",
          inputs: {
            file: { value: "ggg-sfx.melee.bludgeoning.strike.one-hand.01" },
            item: { connection: "BXyrMIMyXv6CSbBx:outputs:entry" },
            location: { connection: "7c7dhNhbkOrtAQCj:outputs:entry" },
            moveTowards: { connection: "TVQR4MGa8PhAzYl2:outputs:entry" },
          },
          outs: { out: { connection: "oAzxghuMEWIzBs64:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "Lk28LsCtTdkiQlEI:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 951.1666666666661, y: 296.6666666666666 },
          id: "jZPzDRM9bnJ2AcvF",
        },
        {
          inputs: {
            entry: { connection: "Lk28LsCtTdkiQlEI:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 2598.1904761904757, y: 148.52380952380958 },
          id: "BXyrMIMyXv6CSbBx",
        },
      ],
      variables: {
        "dLEibmT6y3QKZ76N:outputs:NYS3GRGaJPQmcCd5": {
          isArray: false,
          label: "Name",
          type: "text",
        },
        "dLEibmT6y3QKZ76N:outputs:Uq7e1x1vFbqTGAVi": {
          isArray: false,
          label: "UUID",
          type: "text",
        },
        "Lk28LsCtTdkiQlEI:outputs:ypcPlODbhw3Bq7ac": {
          isArray: false,
          label: "Outcome",
          type: "text",
        },
        "K23FZsU4vkvwgej3:outputs:source": {
          isArray: false,
          label: "Source",
          type: "target",
        },
        "K23FZsU4vkvwgej3:outputs:target": {
          isArray: false,
          label: "Target",
          type: "target",
        },
        "Lk28LsCtTdkiQlEI:outputs:item": {
          isArray: false,
          label: "Item",
          type: "item",
        },
      },
    }),
    RANGED: JSON.stringify({
      nodes: [
        {
          id: "batyH25oM1OyQqll",
          position: { x: 152.22222222222217, y: 174.5555555555555 },
          type: "animation-event",
          custom: {
            outputs: {
              D1ZzF5XJ98DTN2sO: {
                id: "D1ZzF5XJ98DTN2sO",
                label: "Outcome",
                slug: "path",
                isArray: false,
                type: "text",
              },
            },
          },
          inputs: { name: { value: "placeholder-trigger-names" } },
          outs: { out: { connection: "VJJia9er3nvmZkWG:ins:in" } },
        },
        {
          type: "file",
          inputs: {
            file: { value: "jb2a.arrow.physical.white" },
            effect: { connection: "W5GVV8neVib1AplE:outputs:effect" },
          },
          position: { x: 1511.9895198537656, y: 364.7262969565254 },
          id: "9Js2ENs0EQndzRva",
          outs: { out: { connection: "fKz6kfBdKvQxpS3p:ins:in" } },
        },
        {
          type: "massloop",
          position: { x: 433.09950036400176, y: 205.16931228060497 },
          id: "VJJia9er3nvmZkWG",
          inputs: {
            sources: { connection: "batyH25oM1OyQqll:outputs:sources" },
            targets: { connection: "batyH25oM1OyQqll:outputs:targets" },
          },
          outs: {
            outAfter: { connection: "OM8rye07AEY8QcG2:ins:in" },
            out: { connection: "W5GVV8neVib1AplE:ins:in" },
          },
        },
        {
          type: "file",
          inputs: {
            file: { value: "jb2a.arrow.physical.white" },
            effect: { connection: "W5GVV8neVib1AplE:outputs:effect" },
          },
          position: { x: 1492.1323769966225, y: 169.69058267081147 },
          id: "lpqZt25A1LJLE1P6",
          outs: { out: { connection: "fKz6kfBdKvQxpS3p:ins:in" } },
        },
        {
          type: "module-enabled",
          position: { x: 1178.1057065611171, y: 183.5304153105874 },
          id: "TOHz0yTrxxSDzrOq",
          inputs: { module: { value: "jb2a_patreon" } },
          outs: {
            true: { connection: "lpqZt25A1LJLE1P6:ins:in" },
            false: { connection: "9Js2ENs0EQndzRva:ins:in" },
          },
        },
        {
          type: "snd-flow",
          inputs: {
            preset: { value: "troveSound" },
            sound: { connection: "fKz6kfBdKvQxpS3p:outputs:sound" },
          },
          position: { x: 2091.6350105904216, y: 167.79232007249232 },
          id: "QR1Xt2cHdrNKAVMj",
        },
        {
          type: "play",
          position: { x: 867.879120879121, y: 602.4010989010992 },
          id: "OM8rye07AEY8QcG2",
          inputs: { preload: { value: true }, local: { value: true } },
        },
        {
          inputs: {
            entry: { connection: "batyH25oM1OyQqll:outputs:D1ZzF5XJ98DTN2sO" },
          },
          type: "__variable_getter__",
          position: { x: 751.0393772893766, y: 359.06776556776566 },
          id: "Ft0ojvuyw6DYlwi7",
        },
        {
          inputs: {
            entry: { connection: "VJJia9er3nvmZkWG:outputs:source" },
          },
          type: "__variable_getter__",
          position: { x: 1667.8290598290603, y: 78.13522588522596 },
          id: "CVCbE1OCipcoHVqO",
        },
        {
          inputs: {
            entry: { connection: "VJJia9er3nvmZkWG:outputs:target" },
          },
          type: "__variable_getter__",
          position: { x: 1667.0790598290603, y: 125.38522588522596 },
          id: "kDiswQg6mEs3BKVm",
        },
        {
          inputs: {
            entry: { connection: "VJJia9er3nvmZkWG:outputs:target" },
          },
          type: "__variable_getter__",
          position: { x: 757.8611111111111, y: 274.05555555555543 },
          id: "rv8AgPmR6xIxvQWc",
        },
        {
          type: "ez-sound",
          position: { x: 1812.4444444444446, y: 168.8888888888889 },
          id: "fKz6kfBdKvQxpS3p",
          inputs: {
            file: { value: "ggg-sfx.ranged.bow.strike.general.02" },
            location: { connection: "CVCbE1OCipcoHVqO:outputs:entry" },
            moveTowards: { connection: "kDiswQg6mEs3BKVm:outputs:entry" },
            item: { connection: "1eB2sLCpaIyVMN0D:outputs:entry" },
          },
          outs: { out: { connection: "QR1Xt2cHdrNKAVMj:ins:in" } },
        },
        {
          type: "ez-ranged",
          position: { x: 869, y: 171 },
          id: "W5GVV8neVib1AplE",
          inputs: {
            outcome: { connection: "Ft0ojvuyw6DYlwi7:outputs:entry" },
            target: { connection: "rv8AgPmR6xIxvQWc:outputs:entry" },
            source: { connection: "F5bkFdazRF7MRrm7:outputs:entry" },
            item: { connection: "Gd3yKOFHNCkr37cx:outputs:entry" },
          },
          outs: { out: { connection: "TOHz0yTrxxSDzrOq:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "VJJia9er3nvmZkWG:outputs:source" },
          },
          type: "__variable_getter__",
          position: { x: 758.5555555555554, y: 232.66666666666657 },
          id: "F5bkFdazRF7MRrm7",
        },
        {
          inputs: {
            entry: { connection: "batyH25oM1OyQqll:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 761.222222222222, y: 316.4444444444443 },
          id: "Gd3yKOFHNCkr37cx",
        },
        {
          inputs: {
            entry: { connection: "batyH25oM1OyQqll:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 1700.7301587301588, y: 308.0674603174603 },
          id: "1eB2sLCpaIyVMN0D",
        },
      ],
      variables: {
        "batyH25oM1OyQqll:outputs:D1ZzF5XJ98DTN2sO": {
          isArray: false,
          label: "Outcome",
          type: "text",
        },
        "VJJia9er3nvmZkWG:outputs:source": {
          isArray: false,
          label: "Source",
          type: "target",
        },
        "VJJia9er3nvmZkWG:outputs:target": {
          isArray: false,
          label: "Target",
          type: "target",
        },
        "batyH25oM1OyQqll:outputs:item": {
          isArray: false,
          label: "Item",
          type: "item",
        },
      },
    }),
  },
  EFFECTS: {
    GENERAL: JSON.stringify({
      nodes: [
        {
          id: "KsNcLxhKsZ5CVDrT",
          position: { x: -47, y: 195 },
          type: "animation-event",
          inputs: { name: { value: "placeholder-trigger-names" } },
          outs: { out: { connection: "jVCLpfphBootnlgU:ins:in" } },
        },
        {
          type: "get-quality",
          position: { x: 1054.7643467643466, y: 186.8809523809523 },
          id: "WLn3xjevftOPSRnD",
          outs: {
            high: { connection: "4S2fqn0kDqPWC8MN:ins:in" },
            medium: { connection: "hhdJwkWFLMAwDD11:ins:in" },
            low: { connection: "hhdJwkWFLMAwDD11:ins:in" },
            minimal: { connection: "hhdJwkWFLMAwDD11:ins:in" },
          },
        },
        {
          type: "persist",
          inputs: {
            tieToDocs: { connection: "65Kx7uvAMcHbExpR:outputs:entry" },
            Mx8IOX67RhqlFQiU: { value: 250 },
            extraEndDuration: { value: 250 },
            tieTo: { connection: "J2MDHbKZ6FMKKJRU:outputs:entry" },
            effect: { connection: "IgC4Z0QT52c0NKM4:outputs:effect" },
          },
          position: { x: 1302.6190476190473, y: 302.4722222222223 },
          id: "4S2fqn0kDqPWC8MN",
          outs: { out: { connection: "hhdJwkWFLMAwDD11:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "KsNcLxhKsZ5CVDrT:outputs:sources" },
          },
          type: "__variable_getter__",
          position: { x: 1168.1626984126988, y: 426.5238095238097 },
          id: "65Kx7uvAMcHbExpR",
        },
        {
          type: "visibility",
          position: { x: 761.550061050061, y: 187.41666666666663 },
          id: "IgC4Z0QT52c0NKM4",
          inputs: {
            fadeOutDuration: { value: 250 },
            fadeInDuration: { value: 250 },
            effect: { connection: "GDIslq4HmYNleODR:outputs:effect" },
          },
          outs: { out: { connection: "WLn3xjevftOPSRnD:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "KsNcLxhKsZ5CVDrT:outputs:sources" },
          },
          type: "__variable_getter__",
          position: { x: 1544.015873015873, y: 178.80555555555554 },
          id: "o5twe0ectTJ9pn4O",
        },
        {
          type: "snd-flow",
          inputs: {
            preset: { value: "troveSound" },
            sound: { connection: "hhdJwkWFLMAwDD11:outputs:sound" },
          },
          position: { x: 1967.5992063492058, y: 190.1111111111111 },
          id: "iBto5JjiFpGN6ujA",
          outs: { out: { connection: "CGBCTiXDN3iGsA9Q:ins:in" } },
        },
        {
          type: "play",
          position: { x: 2251.605616605616, y: 192.61111111111126 },
          id: "CGBCTiXDN3iGsA9Q",
          inputs: { preload: { value: true }, local: { value: true } },
        },
        {
          type: "ez-effect",
          position: { x: 473.9230769230769, y: 187.5 },
          id: "GDIslq4HmYNleODR",
          inputs: {
            target: { connection: "m2MtwI34LQBss3UG:outputs:entry" },
            file: { value: "jb2a.markers.music_note.blue.01" },
            scale: { value: 2 },
            persistTokenPrototype: { value: true },
          },
          outs: { out: { connection: "IgC4Z0QT52c0NKM4:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "KsNcLxhKsZ5CVDrT:outputs:sources" },
          },
          type: "__variable_getter__",
          position: { x: 326, y: 158 },
          id: "m2MtwI34LQBss3UG",
        },
        {
          type: "extract-item",
          custom: {
            outputs: {
              AXt081EIw66UDbfL: {
                id: "AXt081EIw66UDbfL",
                input: "uuid",
                label: "UUID",
                slug: "path",
                isArray: false,
                type: "text",
              },
            },
          },
          inputs: {
            input: { connection: "KsNcLxhKsZ5CVDrT:outputs:item" },
          },
          position: { x: 218, y: 231.14999999999998 },
          id: "jVCLpfphBootnlgU",
          outs: { out: { connection: "GDIslq4HmYNleODR:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "jVCLpfphBootnlgU:outputs:AXt081EIw66UDbfL" },
          },
          type: "__variable_getter__",
          position: { x: 1171.4722222222222, y: 383.6111111111114 },
          id: "J2MDHbKZ6FMKKJRU",
        },
        {
          type: "ez-sound",
          position: { x: 1676.055555555556, y: 190.11111111111143 },
          id: "hhdJwkWFLMAwDD11",
          inputs: {
            file: { value: "ggg-sfx.magic.arcane.buff.general.03" },
            location: { connection: "o5twe0ectTJ9pn4O:outputs:entry" },
            item: { connection: "vsTRULXuRut1VZTX:outputs:entry" },
          },
          outs: { out: { connection: "iBto5JjiFpGN6ujA:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "KsNcLxhKsZ5CVDrT:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 1571.0555555555557, y: 331.52777777777794 },
          id: "vsTRULXuRut1VZTX",
        },
      ],
      variables: {
        "KsNcLxhKsZ5CVDrT:outputs:sources": {
          isArray: true,
          label: "Sources",
          type: "target",
        },
        "jVCLpfphBootnlgU:outputs:AXt081EIw66UDbfL": {
          isArray: false,
          label: "UUID",
          type: "text",
        },
        "KsNcLxhKsZ5CVDrT:outputs:item": {
          isArray: false,
          label: "Item",
          type: "item",
        },
      },
    }),
  },
  ON_TOKEN: {
    SOURCE_TO_TARGETS: JSON.stringify({
      nodes: [
        {
          id: "ODqjJB2UlowQvpbT",
          position: { x: 3364.5714285714284, y: 217.9999999999992 },
          type: "animation-event",
          inputs: { name: { value: "placeholder-trigger-names" } },
          outs: { out: { connection: "GXXkFr4RKk1bjGgs:ins:in" } },
        },
        {
          type: "massloop",
          position: { x: 5549.571428571429, y: 207.1428571428571 },
          id: "R1ibYd7X8Gy2sDg2",
          inputs: {
            targets: { connection: "eTqpp3edvyiuDtZW:outputs:entry" },
            sources: { connection: "Of2PdCfcxOdCtTnq:outputs:entry" },
          },
          outs: {
            outAfter: { connection: "IQchQ3OpyQ5RRkrc:ins:in" },
            out: { connection: "QCh092zaUm7SjCT8:ins:in" },
          },
        },
        {
          type: "play",
          position: { x: 5889.494505494506, y: 417.92857142857133 },
          id: "IQchQ3OpyQ5RRkrc",
          inputs: { local: { value: true } },
        },
        {
          type: "get-quality",
          position: { x: 3618.5897435897446, y: 218.35714285714243 },
          id: "GXXkFr4RKk1bjGgs",
          outs: {
            low: { connection: "AOWHIZQw6THekd84:ins:in" },
            medium: { connection: "AOWHIZQw6THekd84:ins:in" },
            high: { connection: "AOWHIZQw6THekd84:ins:in" },
            minimal: { connection: "vhecuOzMKRFPe6wp:ins:in" },
          },
        },
        {
          inputs: {
            entry: { connection: "ODqjJB2UlowQvpbT:outputs:sources" },
          },
          type: "__variable_getter__",
          position: { x: 4810.297619047619, y: 184.84523809523785 },
          id: "xdQkvStpatmPuZC7",
        },
        {
          type: "file",
          inputs: {
            file: {
              value: "jb2a.on_token_cast.initiate.001.instant.combined.blue.1",
            },
            effect: { connection: "AOWHIZQw6THekd84:outputs:effect" },
          },
          position: { x: 4441.156288156288, y: 290.25793650793634 },
          id: "8MJPAFzvf9AwEmqI",
          outs: { out: { connection: "NAMATc0YFmRZbUfL:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "ODqjJB2UlowQvpbT:outputs:sources" },
          },
          type: "__variable_getter__",
          position: { x: 3759.174603174604, y: 372.88888888888835 },
          id: "FgjxGeUoaDEwiqIV",
        },
        {
          type: "flow",
          inputs: {
            effect: { connection: "AOWHIZQw6THekd84:outputs:effect" },
          },
          position: { x: 4662.380952380953, y: 287.32936507936455 },
          id: "NAMATc0YFmRZbUfL",
          outs: { out: { connection: "vhecuOzMKRFPe6wp:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "ODqjJB2UlowQvpbT:outputs:targets" },
          },
          type: "__variable_getter__",
          position: { x: 5385.857142857142, y: 116.17857142857156 },
          id: "eTqpp3edvyiuDtZW",
        },
        {
          inputs: {
            entry: { connection: "ODqjJB2UlowQvpbT:outputs:sources" },
          },
          type: "__variable_getter__",
          position: { x: 5380.428571428571, y: 156.17857142857156 },
          id: "Of2PdCfcxOdCtTnq",
        },
        {
          type: "module-enabled",
          position: { x: 4176.920634920635, y: 305.7460317460322 },
          id: "QDDQrLH6i7FdK3Ko",
          inputs: { module: { value: "jb2a_patreon" } },
          outs: {
            false: { connection: "37kfJWBd1jFXbRIH:ins:in" },
            true: { connection: "8MJPAFzvf9AwEmqI:ins:in" },
          },
        },
        {
          type: "file",
          inputs: {
            file: {
              value: "jb2a.on_token_cast.initiate.001.instant.part02.blue.0",
            },
            effect: { connection: "AOWHIZQw6THekd84:outputs:effect" },
          },
          position: { x: 4446.394383394383, y: 475.6547619047616 },
          id: "37kfJWBd1jFXbRIH",
          outs: { out: { connection: "NAMATc0YFmRZbUfL:ins:in" } },
        },
        {
          type: "ez-effect",
          position: { x: 3899.7008547008554, y: 288.5000000000002 },
          id: "AOWHIZQw6THekd84",
          inputs: {
            scale: { value: 2 },
            target: { connection: "FgjxGeUoaDEwiqIV:outputs:entry" },
            persist: { value: false },
            item: { connection: "P8kRoDs1NUARCEY0:outputs:entry" },
          },
          outs: { out: { connection: "QDDQrLH6i7FdK3Ko:ins:in" } },
        },
        {
          type: "ez-sound",
          position: { x: 4962.111111111112, y: 204.77777777777783 },
          id: "vhecuOzMKRFPe6wp",
          inputs: {
            file: { value: "ggg-sfx.magic.arcane.cast.general.02" },
            location: { connection: "xdQkvStpatmPuZC7:outputs:entry" },
            item: { connection: "ohnteR6qHcEPyFw7:outputs:entry" },
          },
          outs: { out: { connection: "UQLA26hKgGJ558ZT:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "ODqjJB2UlowQvpbT:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 3786.1388888888896, y: 473.8055555555558 },
          id: "P8kRoDs1NUARCEY0",
        },
        {
          type: "snd-flow",
          inputs: {
            sound: { connection: "vhecuOzMKRFPe6wp:outputs:sound" },
            preset: { value: "troveSound" },
          },
          position: { x: 5242.63888888889, y: 203.30555555555554 },
          id: "UQLA26hKgGJ558ZT",
          outs: { out: { connection: "R1ibYd7X8Gy2sDg2:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "ODqjJB2UlowQvpbT:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 4814.88888888889, y: 223.5555555555555 },
          id: "ohnteR6qHcEPyFw7",
        },
        {
          type: "file",
          inputs: {
            file: { value: "jb2a.on_token_buff.001.002.blue" },
            effect: { connection: "QCh092zaUm7SjCT8:outputs:effect" },
          },
          position: { x: 6689.727716727716, y: 193.6865079365076 },
          id: "zwolNaX65x3qPh2B",
        },
        {
          type: "module-enabled",
          position: { x: 6421.20634920635, y: 212.03174603174637 },
          id: "g6vQAQiFeIhZLJ8o",
          inputs: { module: { value: "jb2a_patreon" } },
          outs: {
            false: { connection: "j8N0McTV7ZLIqAHA:ins:in" },
            true: { connection: "zwolNaX65x3qPh2B:ins:in" },
          },
        },
        {
          type: "file",
          inputs: {
            file: { value: "jb2a.on_token_buff.001.001.blue" },
            effect: { connection: "QCh092zaUm7SjCT8:outputs:effect" },
          },
          position: { x: 6690.680097680098, y: 381.9404761904756 },
          id: "j8N0McTV7ZLIqAHA",
        },
        {
          type: "ez-effect",
          position: { x: 6143.98656898657, y: 194.78571428571433 },
          id: "QCh092zaUm7SjCT8",
          inputs: {
            scale: { value: 2 },
            persist: { value: false },
            item: { connection: "4uLw13b1uZgxUTwB:outputs:entry" },
            target: { connection: "mU8fQECxMy4LlVFy:outputs:entry" },
          },
          outs: { out: { connection: "g6vQAQiFeIhZLJ8o:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "ODqjJB2UlowQvpbT:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 6027.496031746032, y: 378.8412698412699 },
          id: "4uLw13b1uZgxUTwB",
        },
        {
          inputs: {
            entry: { connection: "R1ibYd7X8Gy2sDg2:outputs:target" },
          },
          type: "__variable_getter__",
          position: { x: 6009.63888888889, y: 264.09126984127 },
          id: "mU8fQECxMy4LlVFy",
        },
      ],
      variables: {
        "R1ibYd7X8Gy2sDg2:outputs:target": {
          isArray: false,
          label: "Target",
          type: "target",
        },
        "ODqjJB2UlowQvpbT:outputs:sources": {
          isArray: true,
          label: "Sources",
          type: "target",
        },
        "ODqjJB2UlowQvpbT:outputs:targets": {
          isArray: true,
          label: "Targets",
          type: "target",
        },
        "ODqjJB2UlowQvpbT:outputs:item": {
          isArray: false,
          label: "Item",
          type: "item",
        },
      },
    }),
    SOURCE: JSON.stringify({
      nodes: [
        {
          id: "U2ATte0vI3sUevPr",
          position: { x: 0, y: 206.28571428571365 },
          type: "animation-event",
          inputs: { name: { value: "placeholder-trigger-names" } },
          outs: { out: { connection: "UWlT1ixLxsTgNddm:ins:in" } },
        },
        {
          type: "snd-flow",
          inputs: {
            preset: { value: "troveSound" },
            sound: { connection: "UlcInj2fR4VQC96H:outputs:sound" },
          },
          position: { x: 1665.0119047619046, y: 222.99999999999977 },
          id: "wQ05S9bCTEyNEnc2",
          outs: { out: { connection: "qEbWhHHcp9IWgrsn:ins:in" } },
        },
        {
          type: "play",
          position: { x: 1950, y: 229.16666666666652 },
          id: "qEbWhHHcp9IWgrsn",
          inputs: { local: { value: true } },
        },
        {
          inputs: {
            entry: { connection: "U2ATte0vI3sUevPr:outputs:sources" },
          },
          type: "__variable_getter__",
          position: { x: 1134.1904761904761, y: 121.4285714285711 },
          id: "wHnY1HGrehRtQqwH",
        },
        {
          type: "file",
          inputs: {
            file: {
              value: "jb2a.on_token_cast.initiate.001.instant.combined.blue.1",
            },
            effect: { connection: "UWlT1ixLxsTgNddm:outputs:effect" },
          },
          position: { x: 1038.0769230769224, y: 206.035714285714 },
          id: "2UgqkoSJT49mHtw4",
          outs: { out: { connection: "UlcInj2fR4VQC96H:ins:in" } },
        },
        {
          type: "module-enabled",
          position: { x: 750.730158730159, y: 223.19047619047666 },
          id: "oeqY0pq54kA3mfLZ",
          inputs: { module: { value: "jb2a_patreon" } },
          outs: {
            false: { connection: "EmbSy7SF0OR5Q2Ti:ins:in" },
            true: { connection: "2UgqkoSJT49mHtw4:ins:in" },
          },
        },
        {
          type: "file",
          inputs: {
            file: {
              value: "jb2a.on_token_cast.initiate.001.instant.part02.blue.0",
            },
            effect: { connection: "UWlT1ixLxsTgNddm:outputs:effect" },
          },
          position: { x: 1039.9816849816848, y: 400.3214285714282 },
          id: "EmbSy7SF0OR5Q2Ti",
          outs: { out: { connection: "UlcInj2fR4VQC96H:ins:in" } },
        },
        {
          type: "ez-effect",
          position: { x: 439, y: 212 },
          id: "UWlT1ixLxsTgNddm",
          inputs: {
            target: { connection: "U2ATte0vI3sUevPr:outputs:sources" },
            scale: { value: 2 },
            item: { connection: "OMqTPOJ38of8EJDx:outputs:entry" },
            persist: { value: false },
          },
          outs: { out: { connection: "oeqY0pq54kA3mfLZ:ins:in" } },
        },
        {
          type: "ez-sound",
          position: { x: 1388.166666666667, y: 224.16666666666669 },
          id: "UlcInj2fR4VQC96H",
          inputs: {
            file: { value: "ggg-sfx.magic.arcane.cast.general.02" },
            location: { connection: "wHnY1HGrehRtQqwH:outputs:entry" },
            item: { connection: "yHqVzsJhwvf8siB4:outputs:entry" },
          },
          outs: { out: { connection: "wQ05S9bCTEyNEnc2:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "U2ATte0vI3sUevPr:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 318.16666666666697, y: 394.1666666666667 },
          id: "OMqTPOJ38of8EJDx",
        },
        {
          inputs: {
            entry: { connection: "U2ATte0vI3sUevPr:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 1142.166666666667, y: 160.16666666666674 },
          id: "yHqVzsJhwvf8siB4",
        },
      ],
      variables: {
        "U2ATte0vI3sUevPr:outputs:sources": {
          isArray: true,
          label: "Sources",
          type: "target",
        },
        "U2ATte0vI3sUevPr:outputs:targets": {
          isArray: true,
          label: "Targets",
          type: "target",
        },
        "U2ATte0vI3sUevPr:outputs:item": {
          isArray: false,
          label: "Item",
          type: "item",
        },
      },
    }),
  },
  TEMPLATES: {
    ALL: JSON.stringify({
      nodes: [
        {
          id: "EOUD8d285d5sEHQp",
          position: { x: 0, y: 200 },
          type: "animation-event",
          custom: {
            outputs: {
              FwYEDNXYIlN9lLFa: {
                id: "FwYEDNXYIlN9lLFa",
                input: "template",
                label: "Template",
                slug: "path",
                isArray: false,
                type: "region",
              },
            },
          },
          inputs: { name: { value: "placeholder-trigger-names" } },
          outs: { out: { connection: "8IdIsB4YZmNeKxub:ins:in" } },
        },
        {
          type: "play",
          position: { x: 1916.3871401469837, y: 209.24995636940002 },
          id: "rbCBJuK9qeopUpir",
          inputs: { preload: { value: true }, local: { value: true } },
        },
        {
          type: "snd-flow",
          inputs: {
            preset: { value: "troveSound" },
            sound: { connection: "tn7DLN557YC71eHh:outputs:sound" },
          },
          position: { x: 1648.75, y: 207.83333333333348 },
          id: "NaYZRHOkbp1MZ8Zo",
          outs: { out: { connection: "rbCBJuK9qeopUpir:ins:in" } },
        },
        {
          type: "execute-script",
          position: { x: 1075.7142857142853, y: 208.2857142857141 },
          id: "ibUNP5euNV3Er4SD",
          custom: {
            inputs: {
              "2ywsLyu3UJjLlaQ7": {
                id: "2ywsLyu3UJjLlaQ7",
                label: "Template",
                slug: "input",
                isArray: false,
                type: "any",
              },
            },
            outputs: {
              oIGHK1uGXt1Ns99Z: {
                id: "oIGHK1uGXt1Ns99Z",
                label: "Point",
                slug: "output",
                isArray: false,
                type: "point",
              },
            },
          },
          inputs: {
            script: {
              value:
                '/**\n * @param {unknown[]} inputs\n * @returns {boolean} to break out current process\n * @returns {{type: EntryType; value: unknown}[]}\n *\n * @example\n * const x = inputs[0];\n * const y = inputs[1];\n * return [{type: "number", value: x + y}];\n */\nconst template = inputs[0]\nreturn [{type: "point", value: template?.shapes?.[0]?.center}];',
            },
            "2ywsLyu3UJjLlaQ7": {
              connection: "YgSXLYafOnSDaJ2h:outputs:entry",
            },
          },
          outs: { out: { connection: "tn7DLN557YC71eHh:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "EOUD8d285d5sEHQp:outputs:FwYEDNXYIlN9lLFa" },
          },
          type: "__variable_getter__",
          position: { x: 830, y: 114 },
          id: "YgSXLYafOnSDaJ2h",
        },
        {
          type: "ez-template",
          position: { x: 261, y: 209 },
          id: "8IdIsB4YZmNeKxub",
          inputs: {
            item: { connection: "EOUD8d285d5sEHQp:outputs:item" },
            template: {
              connection: "EOUD8d285d5sEHQp:outputs:FwYEDNXYIlN9lLFa",
            },
            scale: { value: 1.1 },
          },
          outs: { out: { connection: "ZXQCzc5lqN7kn0kK:ins:in" } },
        },
        {
          type: "file",
          inputs: {
            file: { value: "jb2a.explosion.01.orange" },
            effect: { connection: "8IdIsB4YZmNeKxub:outputs:effect" },
          },
          position: { x: 774, y: 207 },
          id: "kaWWZMIt113FmP53",
          outs: { out: { connection: "ibUNP5euNV3Er4SD:ins:in" } },
        },
        {
          type: "module-enabled",
          position: { x: 486.6532356532366, y: 224.15476190476267 },
          id: "ZXQCzc5lqN7kn0kK",
          inputs: { module: { value: "jb2a_patreon" } },
          outs: {
            false: { connection: "W6FO85Oq4zvUK3oH:ins:in" },
            true: { connection: "kaWWZMIt113FmP53:ins:in" },
          },
        },
        {
          type: "file",
          inputs: {
            file: { value: "jb2a.explosion.01.orange" },
            effect: { connection: "8IdIsB4YZmNeKxub:outputs:effect" },
          },
          position: { x: 775.9047619047624, y: 401.2857142857142 },
          id: "W6FO85Oq4zvUK3oH",
          outs: { out: { connection: "ibUNP5euNV3Er4SD:ins:in" } },
        },
        {
          type: "ez-sound",
          position: { x: 1366, y: 206 },
          id: "tn7DLN557YC71eHh",
          inputs: {
            file: { value: "jb2a.explosion.01.orange" },
            location: {
              connection: "ibUNP5euNV3Er4SD:outputs:oIGHK1uGXt1Ns99Z",
            },
            item: { connection: "6Ie7wiQGd46d7zTy:outputs:entry" },
          },
          outs: { out: { connection: "NaYZRHOkbp1MZ8Zo:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "EOUD8d285d5sEHQp:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 1246, y: 364.75 },
          id: "6Ie7wiQGd46d7zTy",
        },
      ],
      variables: {
        "EOUD8d285d5sEHQp:outputs:FwYEDNXYIlN9lLFa": {
          isArray: false,
          label: "Template",
          type: "region",
        },
        "EOUD8d285d5sEHQp:outputs:item": {
          isArray: false,
          label: "Item",
          type: "item",
        },
      },
    }),
    DOUBLE_CONE: JSON.stringify({
      nodes: [
        {
          id: "qfkSP0FWjxMSjs7Q",
          position: { x: 364, y: 113.7738095238094 },
          type: "animation-event",
          custom: {
            outputs: {
              gV6AKfwukwbZs2pp: {
                id: "gV6AKfwukwbZs2pp",
                input: "template",
                label: "Template",
                slug: "path",
                isArray: false,
                type: "region",
              },
            },
          },
          inputs: { name: { value: "placeholder-trigger-names" } },
          outs: { out: { connection: "poT6PmbQdKKcuG9K:ins:in" } },
        },
        {
          type: "file",
          inputs: {
            file: { value: "jb2a.breath_weapons.fire.cone.orange.01" },
            effect: { connection: "poT6PmbQdKKcuG9K:outputs:effect" },
          },
          position: { x: 1242.0198276972783, y: 278.22224224938276 },
          id: "pSdJ3TYeYoJRQfX4",
          outs: { out: { connection: "UUwdUR26H8RtqIwA:ins:in" } },
        },
        {
          type: "play",
          position: { x: 4315.545870305713, y: 57.138845258288995 },
          id: "3WxZC1po4yv2ZKa5",
          inputs: { preload: { value: true }, local: { value: true } },
        },
        {
          type: "snd-flow",
          inputs: {
            preset: { value: "troveSound" },
            sound: { connection: "3m9TFab2dr7ihacG:outputs:sound" },
          },
          position: { x: 4001.2420634920627, y: 61.83333333333343 },
          id: "8HMJvKLp12cNOvSk",
          outs: { out: { connection: "3WxZC1po4yv2ZKa5:ins:in" } },
        },
        {
          type: "execute-script",
          position: { x: 3442.380952380952, y: 65.88888888888883 },
          id: "jafBmU1MKug9o9jo",
          custom: {
            inputs: {
              tfPwlmgHTkyn9A2E: {
                id: "tfPwlmgHTkyn9A2E",
                label: "Template",
                slug: "input",
                isArray: false,
                type: "any",
              },
            },
            outputs: {
              cHbvAEgbEgVrsNKE: {
                id: "cHbvAEgbEgVrsNKE",
                label: "Point",
                slug: "output",
                isArray: false,
                type: "point",
              },
            },
          },
          inputs: {
            script: {
              value:
                '/**\n * @param {unknown[]} inputs\n * @returns {boolean} to break out current process\n * @returns {{type: EntryType; value: unknown}[]}\n *\n * @example\n * const x = inputs[0];\n * const y = inputs[1];\n * return [{type: "number", value: x + y}];\n */\nconst template = inputs[0]\nreturn [{type: "point", value: template?.shapes?.[0]?.center}];',
            },
            tfPwlmgHTkyn9A2E: { connection: "pCcY7Yp3sGC3JvWX:outputs:entry" },
          },
          outs: { out: { connection: "3m9TFab2dr7ihacG:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "qfkSP0FWjxMSjs7Q:outputs:gV6AKfwukwbZs2pp" },
          },
          type: "__variable_getter__",
          position: { x: 3300.492063492063, y: 179.4444444444445 },
          id: "pCcY7Yp3sGC3JvWX",
        },
        {
          type: "flow",
          position: { x: 1506.4984737484742, y: 82.26767676767702 },
          id: "UUwdUR26H8RtqIwA",
          inputs: {
            effect: { connection: "poT6PmbQdKKcuG9K:outputs:effect" },
          },
          outs: { out: { connection: "EIkZhJ8YmXJVDARV:ins:in" } },
        },
        {
          type: "if-truthy",
          position: { x: 1774.2445054945051, y: 98.54285714285709 },
          id: "EIkZhJ8YmXJVDARV",
          custom: {
            inputs: {
              SDQHkR9J6f3vFln5: {
                id: "SDQHkR9J6f3vFln5",
                label: "doubledCone?",
                slug: "condition",
                isArray: false,
                type: "boolean",
              },
            },
          },
          inputs: { SDQHkR9J6f3vFln5: { value: true } },
          outs: {
            true: { connection: "uprk6UD5V9rtEQcv:ins:in" },
            false: { connection: "jafBmU1MKug9o9jo:ins:in" },
          },
        },
        {
          type: "get-quality",
          position: { x: 2033.5302197802196, y: 209.42857142857133 },
          id: "uprk6UD5V9rtEQcv",
          outs: {
            low: { connection: "qgwYZW7jbI46Vj9B:ins:in" },
            medium: { connection: "qgwYZW7jbI46Vj9B:ins:in" },
            high: { connection: "qgwYZW7jbI46Vj9B:ins:in" },
            minimal: { connection: "jafBmU1MKug9o9jo:ins:in" },
          },
        },
        {
          custom: {
            title: "Second Cone",
            outputs: {
              fgI61nUwlhsscAAY: {
                id: "fgI61nUwlhsscAAY",
                label: "2nd Cone?",
                slug: "entry",
                isArray: false,
                type: "boolean",
              },
            },
          },
          type: "__gate_exit__",
          position: { x: 389.82142857142856, y: -27.607142857142776 },
          id: "pd8x0YoaDFlHNvE3",
          outs: { out: { connection: "poT6PmbQdKKcuG9K:ins:in" } },
        },
        {
          outs: { out: { connection: "pd8x0YoaDFlHNvE3:ins:in" } },
          type: "__gate_entry__",
          position: { x: 3154.249999999999, y: 536.1785714285714 },
          id: "HFT4KkosCqqY8Sc5",
          inputs: { fgI61nUwlhsscAAY: { value: true } },
        },
        {
          type: "rotation",
          position: { x: 2547.2802197802193, y: 296.17857142857156 },
          id: "L3PMXRxUjfF3yVDy",
          inputs: {
            spriteRotation: {
              connection: "qgwYZW7jbI46Vj9B:outputs:cEEr8Cl6mqvzzS6F",
            },
            effect: { connection: "UUwdUR26H8RtqIwA:outputs:effect" },
          },
          outs: { out: { connection: "GaZYPFAPRGyh8zhc:ins:in" } },
        },
        {
          type: "execute-script",
          position: { x: 2255.857142857142, y: 288.6785714285717 },
          id: "qgwYZW7jbI46Vj9B",
          custom: {
            inputs: {
              "5ZJlEf1TbtS0oPYO": {
                id: "5ZJlEf1TbtS0oPYO",
                label: "2nd Cone?",
                slug: "input",
                isArray: false,
                type: "boolean",
              },
            },
            outputs: {
              cEEr8Cl6mqvzzS6F: {
                id: "cEEr8Cl6mqvzzS6F",
                label: "Angle",
                slug: "output",
                isArray: false,
                type: "number",
              },
            },
          },
          inputs: {
            script: {
              value:
                'const angleOffset = 22.5\nconst sign = !!inputs[0] ? -1 : 1;\nreturn [{type: "number", value: sign * angleOffset}];',
            },
            "5ZJlEf1TbtS0oPYO": {
              connection: "3M19mIterleXET2X:outputs:entry",
            },
          },
          outs: { out: { connection: "L3PMXRxUjfF3yVDy:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "pd8x0YoaDFlHNvE3:outputs:fgI61nUwlhsscAAY" },
          },
          type: "__variable_getter__",
          position: { x: 2116.607142857143, y: 375.92857142857156 },
          id: "3M19mIterleXET2X",
        },
        {
          type: "if-truthy",
          position: { x: 2902.857142857143, y: 478.6785714285718 },
          id: "GaZYPFAPRGyh8zhc",
          custom: {
            inputs: {
              f1tDyITokKmYkYfa: {
                id: "f1tDyITokKmYkYfa",
                label: "Finished?",
                slug: "condition",
                isArray: false,
                type: "boolean",
              },
            },
          },
          inputs: {
            f1tDyITokKmYkYfa: { connection: "BkeGbq9KizkPLxC8:outputs:entry" },
          },
          outs: {
            false: { connection: "HFT4KkosCqqY8Sc5:ins:in" },
            true: { connection: "jafBmU1MKug9o9jo:ins:in" },
          },
        },
        {
          inputs: {
            entry: { connection: "pd8x0YoaDFlHNvE3:outputs:fgI61nUwlhsscAAY" },
          },
          type: "__variable_getter__",
          position: { x: 2776.107142857143, y: 524.6785714285718 },
          id: "BkeGbq9KizkPLxC8",
        },
        {
          type: "module-enabled",
          position: { x: 877.3502053502054, y: 125.09199134199116 },
          id: "bS9cCbi0OJRhqYUY",
          inputs: { module: { value: "jb2a_patreon" } },
          outs: {
            true: { connection: "9Oh5mYuoxslWfoge:ins:in" },
            false: { connection: "pSdJ3TYeYoJRQfX4:ins:in" },
          },
        },
        {
          type: "file",
          inputs: {
            file: { value: "jb2a.breath_weapons.fire.cone.orange.02" },
            effect: { connection: "poT6PmbQdKKcuG9K:outputs:effect" },
          },
          position: { x: 1239.1915448689952, y: 90.54547457261515 },
          id: "9Oh5mYuoxslWfoge",
          outs: { out: { connection: "UUwdUR26H8RtqIwA:ins:in" } },
        },
        {
          type: "ez-template",
          position: { x: 645, y: 113 },
          id: "poT6PmbQdKKcuG9K",
          inputs: {
            item: { connection: "qfkSP0FWjxMSjs7Q:outputs:item" },
            template: {
              connection: "qfkSP0FWjxMSjs7Q:outputs:gV6AKfwukwbZs2pp",
            },
          },
          outs: { out: { connection: "bS9cCbi0OJRhqYUY:ins:in" } },
        },
        {
          type: "ez-sound",
          position: { x: 3722.3174603174602, y: 61.42857142857153 },
          id: "3m9TFab2dr7ihacG",
          inputs: {
            file: { value: "ggg-sfx.magic.fire.cast.throw.04.slow" },
            location: {
              connection: "jafBmU1MKug9o9jo:outputs:cHbvAEgbEgVrsNKE",
            },
            item: { connection: "hJmMxxGKzzUnU3uq:outputs:entry" },
          },
          outs: { out: { connection: "8HMJvKLp12cNOvSk:ins:in" } },
        },
        {
          inputs: {
            entry: { connection: "qfkSP0FWjxMSjs7Q:outputs:item" },
          },
          type: "__variable_getter__",
          position: { x: 3590.603174603175, y: 229.214285714286 },
          id: "hJmMxxGKzzUnU3uq",
        },
      ],
      variables: {
        "qfkSP0FWjxMSjs7Q:outputs:gV6AKfwukwbZs2pp": {
          isArray: false,
          label: "Template",
          type: "region",
        },
        "pd8x0YoaDFlHNvE3:outputs:fgI61nUwlhsscAAY": {
          isArray: false,
          label: "2nd Cone?",
          type: "boolean",
        },
        "qfkSP0FWjxMSjs7Q:outputs:item": {
          isArray: false,
          label: "Item",
          type: "item",
        },
      },
    }),
  },
};

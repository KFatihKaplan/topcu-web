'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "6eed7746c255996ca7e58c978bbda6ea",
".git/config": "920a11de313bfb8d93d81f4a3a5b71b6",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "dbc1bc18799ff7e65fc62340765e2709",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "6aa1fe4d6f5ea653423a4d9e9669ddd5",
".git/logs/refs/heads/main": "6aa1fe4d6f5ea653423a4d9e9669ddd5",
".git/objects/00/93a5726591aa4b3a32e6dffbba6a98440cc81b": "04f02dd7e4bcbf076ffea05a4ac8a5e5",
".git/objects/02/984da98f46afa7ba0a597688c1d933a48e4b33": "c2ac16f0f46442dd5cb56481ee621fb7",
".git/objects/03/68d1f0fb9d7ebede3edef02375cd3eea79fa66": "1747747faae3f6e82b318e8e344055d6",
".git/objects/04/60ed35c47b3ddb7350f236d17fa566d2e7f7ce": "9375365a321937594963d1d55704a040",
".git/objects/06/1cbcdc8c60de3a9bf584c165271bb4214a1535": "4e1c5685650cf1f5e9d497784f2cd6db",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/09/5619f02846bc9e18ba4d3f317c6a3cf1699bd2": "71c0e806c7a5b3b8c26c01f5e439ebd1",
".git/objects/11/77767a617da851ee17df4ed63e41580bfda7da": "12fc6694afd03785ec11ee1d26bef88a",
".git/objects/12/43f752f3be56559ea67905b8bd7eab9d849cce": "0579ff6fc8a21476579641c002fe105c",
".git/objects/13/a1c6160e6d5923bc0d7d63bf36e8c58e1e5453": "14a6558dfb877369cd996d98c15c0014",
".git/objects/14/12326c55dcca336f4b1da440b3825177958317": "17f909325c1d0e1f2b9a3db876b9c860",
".git/objects/15/618dad8dc1ed2ed972d1bf4eb1938aa5f00c42": "166f0a85bbb1833d0acdcf5d47a3c415",
".git/objects/18/02512dd8c0079b3b3d72cb306b1e3053bd2c59": "f360284f69415bad80a008cb123474f7",
".git/objects/1b/186e796509d005e37ede90ebc3515edc25a665": "448ca9d5c2d0fa2bce32f32c4c4f0cfa",
".git/objects/1d/d5dd48cf0034bc81651fe5317fa92f28fa5949": "35474e5fc54f2f50484a7df1680acefc",
".git/objects/1e/a13c3f580e3d437e3413b577b4c87ccb40ed83": "989311462577cc3c25db85151b213e42",
".git/objects/20/3f955d115a8c5150cd18a5b40ce9f895e73f87": "efa3f93b21511110fcc84b2f3b6a5942",
".git/objects/20/8ae2349a65b6af839a1b5854a4fe9e1e0373bb": "f579332d33245a5ca0f7e39e0e17d889",
".git/objects/25/8489b2672b8c2943451d687d0e7959fe3e9dd9": "6930b0257d972790f6e594d165da374a",
".git/objects/25/9201933387877ddbb48940365d4670f5a208fb": "8e8050a0668edef7d36cd625ec54764d",
".git/objects/26/e8dc259f1727505dfaf7418ddeda8c51f7a7b9": "b0f6d855885140d60379418fdd6cc1c6",
".git/objects/2d/71c1d0970774a0d3cbba2605103ca6e2adb800": "0785f3de77bdafa80688eaa23cc55237",
".git/objects/2f/20cbe667ca5cd871410dc50dc4b1a30c1d6267": "46c31a50470b651b459c36b35ff0960c",
".git/objects/2f/22ba6ca4dbc12145ae40b14c3368f387cba0e2": "2424740dde744fbd71bc95d47db8482b",
".git/objects/2f/dce3d7ddb0f0f12e418fe9c74c2bd70ce7b6de": "c73aac8a771fe30c3482fee1cbdf38a2",
".git/objects/31/a505db56605db8386a1561abdfffee0cd2bc10": "c9bee5a77c7d10406afe0a589a5a10fa",
".git/objects/35/4c0f22b4a24bfeae40d3a84717004239ab7b64": "754b3c8e145d7538b1aca7dbc9f8c00d",
".git/objects/35/b759af52b648476a61be5c03a6ff773eea72a7": "4b2b0b0fe48b2b0c27c2de832d9a64e2",
".git/objects/36/d69f9e4723f5477dff045d910e092853ab7f6d": "6b5152b25c17dcf108e6a40104d66c61",
".git/objects/39/efa57bbebb45bb4ecb3fdec083fcb5c23dd7e2": "d4f7df7812a5d71fc71ed04fae690f05",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/3a/d073bfc3b5dc29a2d8a9a8b7878ad4e33e980b": "09ba2cbbcaf1e61368295c68adb159ac",
".git/objects/3b/4029e6177aaa5a6cc535d1564a281cfd1fb6ec": "d66681203465abb689a7feef2236a7e1",
".git/objects/3b/9311509b6b2aaf5f59044fa5f6c9686c1819c4": "55e6836578573b557724692ac3835e90",
".git/objects/3b/c6c8eb795a9dff13bedaa3523f71c619406a39": "5c8ae0f43428a3e3b18c1d4c50b9c813",
".git/objects/3d/76c0b42c934c31a3218d39b6fe5f9c47f4b59c": "ce87acf9a502693e8c17ec62267e0aff",
".git/objects/3f/71060adf081ad470dcb801148f470ad21e2db2": "ffeaa4e2cbf88312c7c4cd91e76513c0",
".git/objects/40/9674190257b4fe80a746e9621b6524d267a59e": "2cf023bf23c52cff4cb0ed475c66b434",
".git/objects/40/c26e28afee33c7829a671b3a0157569b13e44e": "9c92dfd42b0b933ffb91e1fe5a9342c1",
".git/objects/41/72be800a6c02e1d6d9fe09ba7ee7d8a581de72": "d160b1e7e218cd191b95d7dafd5afeaa",
".git/objects/41/795ecb886ee7ea0c0c949e0534d6ef172570f7": "f43f33700371b0e4cb5ddbf33350d7e2",
".git/objects/42/2bfd26e65982a80c1ee15185337e5d8424c35e": "1d5f636ce9df21c3b24149965458dd67",
".git/objects/42/895afff263cef82cda9d1e1794ac65f6512b20": "80813dffb9104f82c17ce30c02285aab",
".git/objects/43/4d4f8850b4a5d27b3853b23f14106ea4fdc2e8": "745ca2c4153b0aab768870484cfc06e7",
".git/objects/45/5c37a7d6ce03a832c112ea29b2e048f0883085": "8dfdf4a1b9f20dc803b78fb29e5cc681",
".git/objects/46/3c022d29a281d783f18f6fbe844a805c6a4e14": "460db567d00b5db548760487d97677d3",
".git/objects/46/a134c89ccb1adcc5ee10c6e4cbd5d6d0247808": "3e4380912a524a7369d83d34c0b87f07",
".git/objects/47/0dae39f6d8f86160dfc7b1032395d30f96f29d": "7d86b70820435e9119640455ca9edce9",
".git/objects/49/110cba3a52539a2456ac302226a37ee4391468": "81d7db51e08951888602fb387497d6d6",
".git/objects/49/b91e36ef9da2916925601f1ce155695d2df563": "39172f1420a41bbfaa6db07f45edb05a",
".git/objects/4a/c6efb528dd6b2d8dc19f9aafe1a7dc022f8276": "1712f3de3c625c4a3fb75163f1f83d30",
".git/objects/4c/733951883a3b0659f720f8de3c18c908e594da": "944e5a15a5e2bc3ddb25f6f6a1f68e79",
".git/objects/4d/2fadb4aad44a87e22c312f34f84f8acce3a9cd": "6b0951d29383511bc308d1b93f976d98",
".git/objects/4e/8f230e332725ff3733a6bfb9225a2a01da072d": "7edddd13e9d4730d4609396e884e76e2",
".git/objects/51/0027156947d1aab2f7460e813ab05a68e03aff": "714ada1315afa56abc24f3b690de175d",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/54/106bdca8b78d50a8abb5060dae86e52a5330bb": "b4da3f1219ddcacda85252e77a9334f0",
".git/objects/55/37683ecf65d620b276cacf007b94ac15f5e825": "a7ce9b8d81ff6503e82f3fbca5bb55fb",
".git/objects/5a/7abf47fc468b6f1d2974572473dae2673d2668": "03728a8059f14bc5beb8b1c1e06d4c97",
".git/objects/5b/83997e2ed0de6718deffa3e6e89d45d5ec8045": "95f48263170d6fa99763318fd3856543",
".git/objects/5b/ae1878fcb8f204e1f8fe9a89013d7c7f76d91c": "7bedb4927ce79b346f47dac255eadb88",
".git/objects/5c/03c7b2f787e48ad5c5daa3c5cbc17880f4f24f": "c4bd60c7c7c6d72e06be6e5e5c0c45ab",
".git/objects/5e/bdc719ac918c184979234dfdcb902406fb3920": "4e0617352ddc02ea77ef60e2b925e9fb",
".git/objects/5e/dd282b962cd087150a202231a1d4de34b0447c": "62b3114d2f25ad62753c5861c78c4acd",
".git/objects/61/e3e6feac32a6b8061d3d42d1b56da9618b06e3": "0c848b417c3c4f108d0f20a43406023a",
".git/objects/66/adf999b00bb05145d0237ddcab72f7bf9a8115": "40aa9f51a7a19f2635c0d9e79c59b3d1",
".git/objects/67/258f5ddbe01f4621a31fa4d84fd347a444857f": "b1d2116e219d4efdf0b0a5838d2e3328",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/69/5dea0e98ec3d8045f9a9330e83b5732755fbe1": "69a5d28b7e5f83f547e5975a9eb28445",
".git/objects/69/9e80798e93f74d80a994e2ff812243bdcb1c57": "203ad62ca937e0b0c9422b7d1b7129c5",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6f/65c014d79d79e7bf0b6d135ef6d6fc11269a14": "a34147648804cef3d8185fb06ad57491",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/76/90ecbdfe69987d8433b081851999f2c1880f22": "62878537203d9972954c4456d2fd367d",
".git/objects/77/057b4fb42ef456ffe6c6b075e51d8a491be118": "f05fdc11573ec0f43fc38dcd3296f0f9",
".git/objects/78/3d5ee5fff0e746784d2ed4ff82738ff224af45": "22adb9179a601b0c7a8408da7b8cae14",
".git/objects/7b/a55088d562b2244bcbd74ee5a28266d62f0bfe": "436c2714e42d45180dcd625545e2189b",
".git/objects/7b/f5350ef1fbc62ef5b2e419ab269699e2054d1b": "83490e6236a6aca2462fe08db803acc2",
".git/objects/7c/17aceab12e21de2629bd37c7c91486889e76c8": "be8dda6f9d069736cf405860fde7a346",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/7c/974a4aa67c689a4b2a844b48f624cb4eeaa6bd": "9f99fc02382fe4a35b881610c5650ab0",
".git/objects/7d/642c1f00da3a6d5fa17489ccb597303c189390": "07b03193611dafdf9ed3adb42ea9c252",
".git/objects/7e/dae3cd56a8f407ab9d97eb3a726b3af51a6744": "38613b70fd7fe80e1eeee11e7dedd406",
".git/objects/7f/4204e70f81e62c1347084e0d26f8780649dd46": "252f74af3129ac95fbb1ae7b7aabf0c8",
".git/objects/7f/aa4d0dfb57b63b77c173c4eb89c837c7a34e3a": "de3c3c98567e7d0aa164fd43f302069f",
".git/objects/83/164928cf5b5da7bf1f683ab961ee0175e96a45": "4c82d0af622439dc59fb30f99c1a40b1",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/85/f27c282cc478acd0af77ca5dc68017e00c1a59": "2c2d7c4e4486ec5819e06eeebba4aacf",
".git/objects/87/3e6dab7bfc88c632d2afcec523d513b61a6518": "6dfbcacd4d9c6a234c1c53d49c699586",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8b/b422c8f54c7ed7342a4c4b740af0af004cbb11": "cf610de77d748dea6ec67fee11e9ac9c",
".git/objects/8d/6f9b6a24530b48a20790b98b1ca3118570928d": "e140a92cd07d8a0b0f6280dfbedff7a2",
".git/objects/8e/21753cdb204192a414b235db41da6a8446c8b4": "1e467e19cabb5d3d38b8fe200c37479e",
".git/objects/90/ada4ac47d8f476fe2bcb615af544e9dee738ed": "04d064a3ac89e84367780ca55409d0a8",
".git/objects/90/c0895014cf464dca8366529d9ceab012d49b01": "2239275861f1dc2def7e7c3a158b2a71",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/98/cce02ed714d84679498663c66ea0205e7fb8c7": "5335741ad1e9f3b2dde555a291ffa4a5",
".git/objects/99/5321847c92a94ddaab557e662224cb0f1ddecf": "68774a08c06452bd3adc4dd7b102f1a0",
".git/objects/9c/b1063a95c1b95a60e105e66f8ae44c160ee78d": "273d3c095626cf8a8a53fae4c6618840",
".git/objects/9f/7196ae448b83e5a0f263b23fe0331f6aa7bdcd": "a0a0b1b78183f575c9bd085f31b0b20d",
".git/objects/9f/931a56d394fc6169653fbde6637fbb179b0924": "db755feb5b953a72463829b491346d6f",
".git/objects/a1/e165b4a382387602484fd8f4d3c46b22de1637": "aed01981f0659f2cc281915e344796f1",
".git/objects/a7/3f4b23dde68ce5a05ce4c658ccd690c7f707ec": "ee275830276a88bac752feff80ed6470",
".git/objects/a7/44aa9a3682b9f1b64d86d55b0eb7739d1e7e47": "03b7cb5c0e67dd6d3d084172a58170ac",
".git/objects/a9/9eb13835d1ad301952d69301bc41be9bfd18bf": "04238123cb75b30dd3cfa65260b7f2db",
".git/objects/ac/354e37ca796521c72de758b981f38f121ed831": "d8d999adf0ffd8fecb1935378d4a0dec",
".git/objects/ad/39816215f53f4d0ea575fcd3dde8eef9ad3d89": "7ab7d4466c06ebf5e9de534de585aac0",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/b1/8706a495b2748b1963c422fd2469d4a308643e": "4a0e260600ebc6096d35dbed3f469b5e",
".git/objects/b1/baf27b86c070442b58e06d16a595a2bd8cfdb1": "6c145e4ff3170a1aac1df457270bdb12",
".git/objects/b3/a8f83cef0e54d863a73a5b03c6fe0bbff44f1c": "18ef8f21f6d787531897d21047f43dac",
".git/objects/b3/caeb009ecabe1b0da4c30527b8a1564d78030d": "b7685cee4230e7e28cba6088b2055d1c",
".git/objects/b6/f49fdfa69fc5f2350ba6f3a5004ba96a5cf44d": "1332b548638dd45879197a9de95ed2ef",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b8/9171dc1d2cf9c324078d70ac45acce8eedcfbc": "afb62f34ae40baea74b52be17af0e919",
".git/objects/b8/e2f5dcca84b28aee761daaf50a6720ec88f51a": "3564a75f33201047b6e500c10808f31c",
".git/objects/b9/1d4cac3a950442006b68bec6ddd8a568b22ca7": "798b7a486db95735f70bffa8bb3392d6",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/bb/3faec4e243e812b288fbfb9235b12ea781eee4": "0ff4ccdd78bde5a1a549cb8c5d03775a",
".git/objects/bc/38d77d73a56d698629a43305b2875d84ae914b": "814f1fd7b30ac96be2f58af4984b90c6",
".git/objects/bc/98033266b64a08212459738866a9ca66d096dc": "8db01401d89cca33049df8dbccde2296",
".git/objects/bd/19eaa5bf41805d72b654e85eb523a096fb3d28": "31fa12aa3245c4ee81e7defd8f1b5738",
".git/objects/bd/f539210302ae886f2519a8fa4c3ed0508cc57d": "7e37676020ee6f459de7d19afa831332",
".git/objects/bf/65c3d8424c5c3da0ab75b2eba4c543b47203b1": "65ac4eca170cee1642aa2f9829e6f039",
".git/objects/c3/1d7c8047687befc30af0098f6326f6896e4112": "aa2c609c6c4cd1cede172ce98041b3b7",
".git/objects/c6/411bfe85195b372f191098b4d5d7feff22c4c4": "eb88eb06e26b5882330eaa1aa698cf6a",
".git/objects/c6/4b059c4d3e2433218e8db89e1dee9e12e55acf": "f53cbe9cf669fa2358c533ec924f3b19",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/ca/1c0323a72e65cf6f697ee3f14b987f846b0b24": "86fddfc62b52d2a295bcb9fdce434999",
".git/objects/ca/25617dcd901950d8eced917292226dc6d6ca68": "ae3d92d9ef7a9ddfd715f0664a606efd",
".git/objects/ca/ccf14740a0a8923f962043bf800a0963cf9010": "f7b8d872983bdd4ce4d4801827adf053",
".git/objects/cd/4b7da50b580b2167caea389ca22502d700d28a": "7115408e8040c6eac2d5c3015270e091",
".git/objects/cd/5342a4b3ea1a2f9fe395262c64479c9254a714": "8414d9d7a360863ac9d92490fd47734e",
".git/objects/ce/0c41375033b8d6c1ac2cb68f1f344b8c561ca9": "c69a5d2c799864177016f2405cf7a456",
".git/objects/cf/35e16eaf84fbf269bb9bdd8de8491c32e17a18": "7d9995cfe1ae56c5de18cedd79ac4dcc",
".git/objects/cf/4a29f65ca812242dc5e41fa8029a78efb5008e": "34421cd5fa2df2d6f8f8b5bf04d7453a",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d5/46e7a376da63b119bfbf67bc3e8bdee0172316": "d79a5af18ced22c5bdc5ede35becf0b3",
".git/objects/d5/8c3e03b3d3711eaf7f0f0d8ee1930133e6358b": "3128a96af6bd6365fda97f0ce107ef48",
".git/objects/d5/ce860bbbce741a524c9f16a58f911a5419dd48": "e7085388cc9817eeec7b34fba8293492",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/874f0abd08d05c5da68979cf0c3cd763df654a": "6fa5b2c989501dd2de9fcdeb93fa38fa",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/da/2444d6d4095ae2deb26a8c0a004d7f6b891994": "7d6b7dad38fcab88f5f291ae1be73dbe",
".git/objects/da/3931d3397704ed7386ead5720011bf64fac18e": "924b8c718be55edb6f0d5fe99693cd86",
".git/objects/da/a80858b7ec78b55fcc22412da0aba02b13ed6c": "55ce39f65ce0016581838a274cd4ea7d",
".git/objects/dc/b5b436834a4375ed7286d8132be0f8eff2b01c": "b3015e8243b70be67708d000ffe3cc6e",
".git/objects/e1/02ca36839147614af3a912bb5879a03e677be5": "86a615dc34fae05af0db90cd087512c0",
".git/objects/e1/de1b0f0c9ee292f31c39ef81c015ceb0f3c2a9": "aabd96fa3044a4dcb176b3729159a2f7",
".git/objects/e2/f3910a270502b692ac7b726b3740ffd38323ed": "5d4c071b1c09d0fe1700400de1b248b0",
".git/objects/e6/9de29bb2d1d6434b8b29ae775ad8c2e48c5391": "c70c34cbeefd40e7c0149b7a0c2c64c2",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ec/cafd618c4ceb3d9673f8560d6727e98dab6835": "54c70de37e29df59d0708da3be2abc3d",
".git/objects/ed/b6848701447e31c93079033ba5262e7190c1c8": "cd51ddf5b36ad7f84bd6b43ebb68bd58",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f4/17996ca8058c8e2eabc83fe4d8c4c558a30715": "49160be202e22455f832f5619737947a",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f6/4c7a5ef250a6cd8531daade5c123e53e7e7a26": "c8c8609eee8c1bf765917f372d1f4559",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/fa/c7f97ac5440d920e0db5c19ed20cd7a279997b": "de7692adc7663414ac79d2d170d7f06d",
".git/objects/fb/b716a1922dcc8c5a939394609c1d55a6d5d292": "178e299be27b61c0073bb1cd0cdd9fd7",
".git/objects/fc/db4d184b8fc4529c6b46066c545d41e9780308": "56bd60dbba8ef3eee29be8ab83af8099",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/objects/fd/3785d509c4e6e5161cffd5e482afe7da4e2de5": "3315e7e775fbf1b46cda0f0b07e15083",
".git/objects/ff/0511d0fb0c6a077528b94fbbe006b408be9a1d": "8b8cfa0d23c424e850a845432fdfde9d",
".git/refs/heads/main": "1bcef029b5a72903f4f0fcf10ee563b4",
"assets/AssetManifest.bin": "86ad5946242af219472d9afa8ae6c58b",
"assets/AssetManifest.bin.json": "ba80179b8993e628d3b51f8bcddd31eb",
"assets/assets/data/manifest.json": "20077a7bc371df558a049ea2ce5b227e",
"assets/assets/data/players.json": "9aae44ecf633d0ef6a329627e156c492",
"assets/assets/fonts/Barlow-Bold.ttf": "6cbe034ff9c2bbad5a1e57a27a400a5d",
"assets/assets/fonts/Barlow-Medium.ttf": "e0c9bb7cbba9be2f4e16f5b2ecc04b9b",
"assets/assets/fonts/Barlow-Regular.ttf": "90af7baeeb14e5434bc8ea30bc25d340",
"assets/assets/fonts/Barlow-SemiBold.ttf": "e1f2fbfbe3cc8b18508d1fffe5e14f76",
"assets/assets/fonts/BarlowCondensed-BoldItalic.ttf": "c1e240346fc97a7cf5e11527be2c5235",
"assets/assets/fonts/BarlowCondensed-ExtraBoldItalic.ttf": "818109f764fff001375a5243db7b8928",
"assets/assets/fonts/OFL.txt": "46cbde1f44ff31807ec209f1b72acad2",
"assets/assets/legal/privacy_en.md": "c98f758614de75da9edfdf63d9564d5a",
"assets/assets/legal/privacy_tr.md": "0d35d13266fec6be25dbf6635b9db011",
"assets/assets/legal/terms_en.md": "852a96ed5888cd3a4d8a002f1757b760",
"assets/assets/legal/terms_tr.md": "775a1e2bc61bd7d5953f11821142e473",
"assets/assets/sounds/correct.wav": "e8fd20f52507bc9c6d1ad80df99c6db6",
"assets/assets/sounds/tick.wav": "4549dd761258f5877deb529be4c17940",
"assets/assets/sounds/whistle.wav": "80cdbd93487a7a4963e455e93b343997",
"assets/assets/sounds/wrong.wav": "23a9865ad891fcc774ba604a3808ebd3",
"assets/FontManifest.json": "f48eb91688087c1232cf3fa0ef2f85e6",
"assets/fonts/MaterialIcons-Regular.otf": "abbc418aa2f19f676953281cdf2724b3",
"assets/NOTICES": "b0691db2a052ba81f66cd7699dcc0d3d",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_local_notifications_web/web/notifications_service_worker.js": "087634de8a8c1c49d00bcd212bf7feb4",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "6fd9a09fd73f799e5d562d01c0866a27",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "850d34ea6cec70c87d3c13011e0d9429",
"icons/Icon-192.png": "58bfb557cdc286e87e2f5fa78c406416",
"icons/Icon-512.png": "c58d169e6be3c2557390bfbb42b36c1d",
"icons/Icon-maskable-192.png": "a3e6a13d060de07dded082bda6ab546c",
"icons/Icon-maskable-512.png": "f066de22a05b5299633070dff186b0cd",
"index.html": "76413dde40f49c52f536867926357b10",
"/": "76413dde40f49c52f536867926357b10",
"main.dart.js": "69c5aec59a2ac8175b4f16c75b31fa21",
"manifest.json": "d09443a32fa957f24df5038d36fe0995",
"version.json": "9fb8790e499f676a05a9f72790ceb656"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}

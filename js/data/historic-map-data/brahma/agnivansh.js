export const agnivanshData = [
    {
        id: 'abu_yagya',
        name: 'आबू यज्ञ',
        subtitle: 'वशिष्ठ का महायज्ञ',
        parent: 'vashistha',
        yug: 'kaliyug',
        parichay: 'आबू पर्वत पर म्लेच्छों के विनाश के लिए ऋषि वशिष्ठ और विश्वामित्र द्वारा किया गया महायज्ञ, जिससे 4 अग्निवंशी क्षत्रिय उत्पन्न हुए।'
    },
    {
        id: 'pratihara',
        name: 'प्रतिहार',
        subtitle: 'प्रथम अग्निवंशी',
        parent: 'abu_yagya',
        yug: 'kaliyug',
        clusterName: 'आर्बुद यज्ञ वंशज',
        parichay: 'अग्निकुंड से प्रकट होने वाले प्रथम वीर, जिन्होंने प्रतिहार (परिहार/गुर्जर-प्रतिहार) वंश की स्थापना की। इन्होने सदियों तक अरबों के आक्रमण से भारत की रक्षा की।'
    },
    {
        id: 'parmar',
        name: 'परमार',
        subtitle: 'द्वितीय अग्निवंशी',
        parent: 'abu_yagya',
        yug: 'kaliyug',
        clusterName: 'आर्बुद यज्ञ वंशज',
        parichay: 'अग्निकुंड से प्रकट होने वाले द्वितीय वीर, जिन्होंने परमार (पवार) वंश की स्थापना की। महान चक्रवर्ती सम्राट विक्रमादित्य और राजा भोज इसी वंश में हुए।'
    },

    {
        id: 'gardabhilla_paramara',
        name: 'गर्दभिल्ल',
        subtitle: 'मालवा के शासक',
        parent: 'parmar',
        yug: 'kaliyug',
        parichay: 'मालवा के शासक। जैन ग्रंथों के अनुसार इन्होंने कालकाचार्य की बहन का अपहरण किया, जिसके कारण शकों ने मालवा पर आक्रमण किया।'
    },
    {
        id: 'bhartrihari_paramara',
        name: 'भर्तृहरि',
        subtitle: 'महान नाथ योगी',
        parent: 'gardabhilla_paramara',
        yug: 'kaliyug',
        parichay: 'राजा गर्दभिल्ल के ज्येष्ठ पुत्र। राजा बने लेकिन बाद में रानी पिंगला के वैराग्य के कारण संन्यास ले लिया और नाथ योगी बन गए। इन्होंने शतकत्रय (नीतिशतक, शृंगारशतक, वैराग्यशतक) की रचना की।'
    },
    {
        id: 'vikramaditya_paramara',
        name: 'चक्रवर्ती विक्रमादित्य',
        subtitle: 'विक्रम संवत के संस्थापक (57 BC)',
        parent: 'gardabhilla_paramara',
        yug: 'kaliyug',
        isProminent: true,
        parichay: 'इन्होंने 57 ईसा पूर्व में शकों को भारत से खदेड़कर विक्रम संवत की स्थापना की। इनका दरबार नवरत्नों (कालिदास, वराहमिहिर आदि) से सुशोभित था।'
    },
    {
        id: 'vikramasena_paramara',
        name: 'विक्रमसेन',
        subtitle: 'विक्रमादित्य के पुत्र',
        parent: 'vikramaditya_paramara',
        yug: 'kaliyug',
        parichay: 'विक्रमादित्य के पुत्र, जिन्हें कथाओं में चंद्रसेन भी कहा गया है।'
    },

    // Historical Paramara Dynasty
    {
        id: 'upendra_paramara',
        name: 'उपेन्द्र (कृष्णराज)',
        subtitle: 'परमार वंश के संस्थापक (9वीं सदी)',
        parent: 'parmar',
        yug: 'kaliyug',
        clusterName: 'परमार वंश',
        parichay: 'मालवा में परमार राजवंश के संस्थापक। संभवतः राष्ट्रकूटों के सामंत थे।'
    },
    {
        id: 'vairisimha_1',
        name: 'वैरीसिंह (प्रथम)',
        subtitle: 'उपेन्द्र के उत्तराधिकारी',
        parent: 'upendra_paramara',
        yug: 'kaliyug',
        clusterName: 'परमार वंश'
    },
    {
        id: 'siyaka_1',
        name: 'सीयक (प्रथम)',
        subtitle: 'वैरीसिंह के उत्तराधिकारी',
        parent: 'vairisimha_1',
        yug: 'kaliyug',
        clusterName: 'परमार वंश'
    },
    {
        id: 'vakpatiraja_1',
        name: 'वाक्पतिराज (प्रथम)',
        subtitle: 'सीयक प्रथम के उत्तराधिकारी',
        parent: 'siyaka_1',
        yug: 'kaliyug',
        clusterName: 'परमार वंश'
    },
    {
        id: 'vairisimha_2',
        name: 'वैरीसिंह (द्वितीय)',
        subtitle: 'वाक्पतिराज के उत्तराधिकारी',
        parent: 'vakpatiraja_1',
        yug: 'kaliyug',
        clusterName: 'परमार वंश'
    },
    {
        id: 'siyaka_2',
        name: 'हर्ष सीयक (द्वितीय)',
        subtitle: 'स्वतंत्र परमार राज्य के संस्थापक',
        parent: 'vairisimha_2',
        yug: 'kaliyug',
        clusterName: 'परमार वंश',
        parichay: 'इन्होंने 972 ई. में राष्ट्रकूट राजधानी मान्यखेत पर आक्रमण कर परमारों को एक स्वतंत्र संप्रभु शक्ति बनाया।'
    },

    {
        id: 'munja_paramara',
        name: 'वाक्पति मुंज',
        subtitle: 'महान योद्धा और कवि',
        parent: 'siyaka_2',
        yug: 'kaliyug',
        parichay: 'सीयक के दत्तक पुत्र। महान योद्धा और विद्वानों के आश्रयदाता। धार इनकी राजधानी थी।'
    },
    {
        id: 'sindhuraja_paramara',
        name: 'सिंधुराज',
        subtitle: 'मुंज के भाई',
        parent: 'siyaka_2',
        yug: 'kaliyug',
        parichay: 'इन्होंने चालुक्यों से युद्ध कर परमार राज्य को बचाया।'
    },
    {
        id: 'bhoja_paramara',
        name: 'चक्रवर्ती राजा भोज',
        subtitle: 'परमार वंश के सबसे महान सम्राट',
        parent: 'sindhuraja_paramara',
        yug: 'kaliyug',
        isProminent: true,
        parichay: 'परमार वंश के सबसे महान राजा (1010-1055 AD)। भोपाल शहर (भोजपाल) बसाया। भोजेश्वर शिव मंदिर बनवाया। एक महान योद्धा, विद्वान और 84 से अधिक ग्रंथों के रचयिता।'
    },
    {
        id: 'jayasimha_1_paramara',
        name: 'जयसिंह (प्रथम)',
        subtitle: 'राजा भोज के उत्तराधिकारी',
        parent: 'bhoja_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'udayaditya_paramara',
        name: 'उदयादित्य',
        subtitle: 'मालवा के शासक',
        parent: 'bhoja_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी',
        parichay: 'इन्होंने भोज के बाद परमार राज्य को नष्ट होने से बचाया और उदयपुर (मध्य प्रदेश) में नीलकंठेश्वर मंदिर बनवाया।'
    },
    {
        id: 'lakshmadeva_paramara',
        name: 'लक्ष्मदेव',
        subtitle: 'उदयादित्य के पुत्र',
        parent: 'udayaditya_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'naravarman_paramara',
        name: 'नरवर्मन',
        subtitle: 'उदयादित्य के पुत्र',
        parent: 'udayaditya_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'yashovarman_paramara',
        name: 'यशोवर्मन',
        subtitle: 'नरवर्मन के पुत्र',
        parent: 'naravarman_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'jayavarman_1_paramara',
        name: 'जयवर्मन (प्रथम)',
        subtitle: 'यशोवर्मन के पुत्र',
        parent: 'yashovarman_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'vindhyavarman_paramara',
        name: 'विंध्यवर्मन',
        subtitle: 'परमार राजा',
        parent: 'jayavarman_1_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'subhatavarman_paramara',
        name: 'सुभटवर्मन',
        subtitle: 'विंध्यवर्मन के पुत्र',
        parent: 'vindhyavarman_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'arjunavarman_1_paramara',
        name: 'अर्जुनवर्मन (प्रथम)',
        subtitle: 'सुभटवर्मन के पुत्र',
        parent: 'subhatavarman_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'devapala_paramara',
        name: 'देवपाल',
        subtitle: 'परमार राजा',
        parent: 'arjunavarman_1_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'jaitugideva_paramara',
        name: 'जैतुगीदेव',
        subtitle: 'देवपाल के पुत्र',
        parent: 'devapala_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'jayavarman_2_paramara',
        name: 'जयवर्मन (द्वितीय)',
        subtitle: 'जैतुगीदेव के भाई',
        parent: 'devapala_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'jayasimha_2_paramara',
        name: 'जयसिंह (द्वितीय)',
        subtitle: 'परमार राजा',
        parent: 'jayavarman_2_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'arjunavarman_2_paramara',
        name: 'अर्जुनवर्मन (द्वितीय)',
        subtitle: 'परमार राजा',
        parent: 'jayasimha_2_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'bhoja_2_paramara',
        name: 'भोज (द्वितीय)',
        subtitle: 'परमार राजा',
        parent: 'arjunavarman_2_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी'
    },
    {
        id: 'mahalakadeva_paramara',
        name: 'महलकदेव',
        subtitle: 'परमार वंश के अंतिम शासक',
        parent: 'bhoja_2_paramara',
        yug: 'kaliyug',
        clusterName: 'राजा भोज के उत्तराधिकारी',
        parichay: 'परमार वंश के अंतिम शासक। 1305 ई. में दिल्ली के सुल्तान अलाउद्दीन खिलजी की सेना ने इन्हें और इनके मंत्री गोगादेव को मांडू में पराजित कर मार डाला, जिससे परमार वंश का अंत हो गया।'
    },




    // ----------------------------------------------------
    // UJJAINIYA PARMAR DYNASTY (Bhojpur, Bihar)
    // ----------------------------------------------------
    {
        id: 'santan_sahi_ujjainiya',
        name: 'संतान साही (सनातन सिंह)',
        subtitle: 'उज्जैनिया परमार वंश के संस्थापक',
        parent: 'mahalakadeva_paramara',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)',
        parichay: 'मालवा (उज्जैन) के पतन के बाद परमार वंश की एक शाखा बिहार के भोजपुर क्षेत्र में विस्थापित हुई। 1320 ई. के आसपास संतान साही ने भोजपुर में उज्जैनिया परमार वंश की स्थापना की।'
    },
    {
        id: 'hunkar_sahi_ujjainiya',
        name: 'हुंकार साही',
        subtitle: 'संतान साही के पुत्र',
        parent: 'santan_sahi_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)',
        parichay: 'इन्होंने भोजपुर के चेरो शासकों को पराजित कर अपनी सत्ता स्थापित की और बिहिया को अपनी राजधानी बनाया।'
    },
    {
        id: 'dev_sahi_ujjainiya',
        name: 'देव साही',
        subtitle: 'हुंकार साही के पुत्र',
        parent: 'hunkar_sahi_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)'
    },
    {
        id: 'dullah_sahi_ujjainiya',
        name: 'दुल्लाह साही',
        subtitle: 'देव साही के भाई',
        parent: 'hunkar_sahi_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)',
        parichay: 'अपने बड़े भाई देव साही के बाद गद्दी पर बैठे। 85 वर्ष की उम्र तक राज किया।'
    },
    {
        id: 'ram_sahi_ujjainiya',
        name: 'राम साही',
        subtitle: 'दुल्लाह साही के पुत्र',
        parent: 'dullah_sahi_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)'
    },
    {
        id: 'durlabh_deo_ujjainiya',
        name: 'राजा दुर्लभ देव',
        subtitle: 'राम साही के उत्तराधिकारी',
        parent: 'ram_sahi_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)',
        parichay: 'इन्होंने 1489 ई. में गद्दी संभाली। इनके पांच पुत्र थे, जिनमें उत्तराधिकार का भयंकर युद्ध हुआ।'
    },
    {
        id: 'badal_singh_ujjainiya',
        name: 'बादल सिंह',
        subtitle: 'दुर्लभ देव के ज्येष्ठ पुत्र',
        parent: 'durlabh_deo_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)'
    },
    {
        id: 'shivram_singh_ujjainiya',
        name: 'शिवराम सिंह',
        subtitle: 'दुर्लभ देव के पुत्र',
        parent: 'durlabh_deo_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)'
    },
    {
        id: 'mahipal_singh_ujjainiya',
        name: 'महिपाल सिंह',
        subtitle: 'दुर्लभ देव के पुत्र',
        parent: 'durlabh_deo_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)'
    },
    {
        id: 'gajpati_sahi_ujjainiya',
        name: 'राजा गजपति साही',
        subtitle: 'महान उज्जैनिया शासक',
        parent: 'badal_singh_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)',
        parichay: 'इन्होंने 1534 ई. में शेरशाह सूरी की सहायता से बंगाल की सेना को सूरजगढ़ा के युद्ध में पराजित किया था। जगदीशपुर को राजधानी बनाया।'
    },
    {
        id: 'dalpati_sahi_ujjainiya',
        name: 'राजा दलपति साही',
        subtitle: 'महिपाल सिंह के पुत्र',
        parent: 'mahipal_singh_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)'
    },
    {
        id: 'mukutman_sahi_ujjainiya',
        name: 'मुकुटमन साही',
        subtitle: 'दलपति साही के पुत्र',
        parent: 'dalpati_sahi_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)'
    },
    {
        id: 'narayan_mal_ujjainiya',
        name: 'राजा नारायण मल',
        subtitle: 'दलपति साही के वंशज',
        parent: 'dalpati_sahi_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)',
        parichay: 'इन्होंने 1607 ई. में गद्दी संभाली और बक्सर के युद्ध में चेरो और मुंडा सेना को पराजित किया।'
    },
    {
        id: 'amar_singh_1_ujjainiya',
        name: 'राजा अमर सिंह (प्रथम)',
        subtitle: 'नारायण मल के पुत्र',
        parent: 'narayan_mal_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)'
    },
    {
        id: 'rudra_singh_ujjainiya',
        name: 'राजा रुद्र सिंह',
        subtitle: 'अमर सिंह के पुत्र',
        parent: 'amar_singh_1_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)',
        parichay: 'इन्होंने औरंगजेब के खिलाफ विद्रोह किया था।'
    },
    {
        id: 'horil_singh_ujjainiya',
        name: 'राजा होरिल सिंह',
        subtitle: 'डुमराँव राज के संस्थापक',
        parent: 'rudra_singh_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)',
        parichay: 'इन्होंने डुमराँव शहर बसाया और स्वतंत्र डुमराँव राज की स्थापना की (1709 ई.)।'
    },
    {
        id: 'sahabzada_singh_ujjainiya',
        name: 'राजा साहबज़ादा सिंह',
        subtitle: 'जगदीशपुर रियासत के राजा',
        parent: 'horil_singh_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)'
    },
    {
        id: 'veer_kunwar_singh',
        name: 'बाबू वीर कुंवर सिंह',
        subtitle: '1857 की क्रांति के महान योद्धा',
        parent: 'sahabzada_singh_ujjainiya',
        yug: 'kaliyug',
        isProminent: true,
        clusterName: 'उज्जैनिया परमार (भोजपुर)',
        parichay: '1857 के प्रथम स्वतंत्रता संग्राम के महान योद्धा। इन्होंने 80 वर्ष की आयु में अंग्रेजों को कई बार पराजित किया और शाहाबाद क्षेत्र को स्वतंत्र कराया।'
    },
    {
        id: 'amar_singh_2_ujjainiya',
        name: 'बाबू अमर सिंह (द्वितीय)',
        subtitle: 'वीर कुंवर सिंह के भाई',
        parent: 'sahabzada_singh_ujjainiya',
        yug: 'kaliyug',
        clusterName: 'उज्जैनिया परमार (भोजपुर)',
        parichay: 'इन्होंने वीर कुंवर सिंह के निधन के बाद 1857 की क्रांति का नेतृत्व किया और शाहाबाद में समानांतर सरकार चलाई।'
    },

    {
        id: 'chalukya',
        name: 'चालुक्य',
        subtitle: 'तृतीय अग्निवंशी',
        parent: 'abu_yagya',
        yug: 'kaliyug',
        clusterName: 'आर्बुद यज्ञ वंशज',
        parichay: 'अग्निकुंड से प्रकट होने वाले तृतीय वीर, जिन्होंने चालुक्य (सोलंकी) वंश की स्थापना की।'
    },
    {
        id: 'chauhan',
        name: 'चौहान',
        subtitle: 'चतुर्थ अग्निवंशी',
        parent: 'abu_yagya',
        yug: 'kaliyug',
        clusterName: 'आर्बुद यज्ञ वंशज',
        parichay: 'अग्निकुंड से सबसे अंत में चार भुजाओं के साथ प्रकट होने वाले वीर, जिन्होंने चौहान (चाहमान) वंश की स्थापना की। पृथ्वीराज चौहान इसी वंश में हुए।'
    },
    {
        id: 'khadgalsen_khandela',
        name: 'राजा खड़गसेन',
        subtitle: 'खंडेला के शासक',
        parent: 'chauhan',
        yug: 'kaliyug',
        clusterName: 'खंडेला चौहान शाखा',
        parichay: 'प्राचीन खंडेला (सीकर) के प्रतापी शासक। इनकी वंशावली सीधे किसी विशिष्ट ऐतिहासिक चौहान शासक से नहीं जुड़ती, बल्कि यह समाज के भाटों और चारणों की पारंपरिक लोककथाओं पर आधारित है जो इन्हें चौहान मानते हैं।'
    },
    {
        id: 'sujansen_maheshwari',
        name: 'राजा सुजानसेन',
        subtitle: 'माहेश्वरी समाज के आदि-पुरुष',
        parent: 'khadgalsen_khandela',
        yug: 'kaliyug',
        parichay: 'खंडेला के शासक। जब ऋषियों के श्राप से ये और इनके दरबार के 72 राजपूत सरदार पत्थर बन गए, तो भगवान शिव (महेश) की कृपा से उन्हें जीवनदान मिला और उन्होंने क्षत्रिय धर्म त्याग कर वैश्य धर्म (व्यापार) अपनाया। चूँकि सुजानसेन ने स्वयं भी तलवार त्यागी थी, उन्हें माहेश्वरी समाज का आदि-पुरुष माना जाता है।',
        kathayein: "माहेश्वरी उत्पत्ति कथा: राजा सुजानसेन शिकार खेलते हुए यज्ञ भंग कर बैठे, जिससे ऋषियों ने उन्हें और उनके 72 उमरावों (दरबारी सरदारों) को पत्थर बनने का श्राप दिया। रानी चन्द्रावती की तपस्या से प्रसन्न होकर भगवान शिव (महेश) ने उन्हें पुनर्जीवित किया। शिवजी के नाम पर यह पूरा समाज 'माहेश्वरी' कहलाया।"
    },



    // ----------------------------------------------------
    // CHALUKYA (SOLANKI) DYNASTY OF GUJARAT
    // ----------------------------------------------------
    {
        id: 'chalukya_hero',
        name: 'वीर चुलुक्य',
        subtitle: 'वंश के मूल पुरुष',
        parent: 'chalukya',
        yug: 'kaliyug',
        parichay: 'अग्निकुंड (या ब्रह्मा जी के चुलुक) से उत्पन्न मूल पुरुष, जिनसे चालुक्य/सोलंकी वंश चला।'
    },
    {
        id: 'mularaja_1_chalukya',
        name: 'मूलराज (प्रथम)',
        subtitle: 'गुजरात सोलंकी वंश के संस्थापक (940 ई.)',
        parent: 'chalukya_hero',
        yug: 'kaliyug',
        clusterName: 'चालुक्य (सोलंकी) वंश',
        parichay: 'इन्होंने अन्हिलवाड़ा (पाटन) को राजधानी बनाकर गुजरात में चालुक्य वंश की स्वतंत्र सत्ता स्थापित की।'
    },
    {
        id: 'chamundaraja_chalukya',
        name: 'चामुंडराज',
        subtitle: 'मूलराज के पुत्र',
        parent: 'mularaja_1_chalukya',
        yug: 'kaliyug',
        clusterName: 'चालुक्य (सोलंकी) वंश'
    },
    {
        id: 'vallabharaja_chalukya',
        name: 'वल्लभराज',
        subtitle: 'चामुंडराज के पुत्र',
        parent: 'chamundaraja_chalukya',
        yug: 'kaliyug',
        clusterName: 'चालुक्य (सोलंकी) वंश'
    },
    {
        id: 'durlabharaja_chalukya',
        name: 'दुर्लभराज',
        subtitle: 'चामुंडराज के पुत्र',
        parent: 'chamundaraja_chalukya',
        yug: 'kaliyug',
        clusterName: 'चालुक्य (सोलंकी) वंश'
    },
    {
        id: 'nagaraja_chalukya',
        name: 'नागराज',
        subtitle: 'चामुंडराज के पुत्र',
        parent: 'chamundaraja_chalukya',
        yug: 'kaliyug',
        clusterName: 'चालुक्य (सोलंकी) वंश'
    },
    {
        id: 'bhima_1_chalukya',
        name: 'भीमदेव (प्रथम)',
        subtitle: 'सोलंकी सम्राट',
        parent: 'nagaraja_chalukya',
        yug: 'kaliyug',
        isProminent: true,
        parichay: 'इनके शासनकाल (1025 ई.) में महमूद गजनवी ने सोमनाथ मंदिर पर आक्रमण किया था। भीमदेव ने मोढेरा का सूर्य मंदिर बनवाया।'
    },
    {
        id: 'udayamati_queen',
        name: 'रानी उदयमती',
        subtitle: 'रानी की वाव की निर्मात्री',
        parent: '',
        spouseOf: 'bhima_1_chalukya',
        yug: 'kaliyug',
        parichay: 'इन्होंने अपने पति भीमदेव की याद में पाटन में विश्व प्रसिद्ध "रानी की वाव" (Stepwell) का निर्माण करवाया था।'
    },
    {
        id: 'karna_1_chalukya',
        name: 'कर्णदेव (प्रथम)',
        subtitle: 'भीमदेव के पुत्र',
        parent: 'bhima_1_chalukya',
        mother: 'udayamati_queen',
        yug: 'kaliyug',
        clusterName: 'चालुक्य (सोलंकी) वंश',
        parichay: 'इन्होंने कर्णावती (आधुनिक अहमदाबाद) नगर बसाया।'
    },
    {
        id: 'jayasimha_siddharaja',
        name: 'जयसिंह सिद्धराज',
        subtitle: 'सोलंकी वंश का स्वर्ण काल',
        parent: 'karna_1_chalukya',
        yug: 'kaliyug',
        isProminent: true,
        parichay: 'गुजरात के सबसे महान और प्रतापी सम्राट (1092–1142)। इन्होंने \'अवंतिनाथ\' की उपाधि धारण की और साम्राज्य का अत्यधिक विस्तार किया।'
    },
    {
        id: 'tribhuvanapala_chalukya',
        name: 'त्रिभुवनपाल',
        subtitle: 'कुमारपाल के पिता',
        parent: 'karna_1_chalukya',
        yug: 'kaliyug',
        clusterName: 'चालुक्य (सोलंकी) वंश'
    },
    {
        id: 'kumarapala_chalukya',
        name: 'कुमारपाल',
        subtitle: 'सोलंकी सम्राट',
        parent: 'tribhuvanapala_chalukya',
        yug: 'kaliyug',
        parichay: 'जैन आचार्य हेमचंद्र के अनुयायी। इनके समय में जैन धर्म का गुजरात में बहुत प्रसार हुआ।'
    },
    {
        id: 'ajayapala_chalukya',
        name: 'अजयपाल',
        subtitle: 'कुमारपाल के भतीजे',
        parent: 'kumarapala_chalukya',
        yug: 'kaliyug',
        clusterName: 'चालुक्य (सोलंकी) वंश'
    },
    {
        id: 'mularaja_2_chalukya',
        name: 'मूलराज (द्वितीय)',
        subtitle: 'अजयपाल के पुत्र',
        parent: 'ajayapala_chalukya',
        yug: 'kaliyug',
        clusterName: 'चालुक्य (सोलंकी) वंश'
    },
    {
        id: 'naiki_devi_queen',
        name: 'राजमाता नायकी देवी',
        subtitle: 'मुहम्मद गौरी को हराने वाली',
        parent: '',
        spouseOf: 'ajayapala_chalukya',
        yug: 'kaliyug',
        parichay: 'बालक मूलराज द्वितीय की संरक्षिका (Regent)। 1178 ई. में \'कसाह्रदा के युद्ध\' में इन्होंने मुहम्मद गौरी को युद्धभूमि में इतनी बुरी तरह हराया कि गौरी कई सालों तक भारत की तरफ नहीं लौटा।'
    },
    {
        id: 'bhima_2_chalukya',
        name: 'भीमदेव (द्वितीय)',
        subtitle: 'अजयपाल के पुत्र',
        parent: 'ajayapala_chalukya',
        mother: 'naiki_devi_queen',
        yug: 'kaliyug',
        clusterName: 'चालुक्य (सोलंकी) वंश'
    },

    {
        id: 'tribhuvanapala_2_chalukya',
        name: 'त्रिभुवनपाल (द्वितीय)',
        subtitle: 'अंतिम सोलंकी राजा',
        parent: 'bhima_2_chalukya',
        yug: 'kaliyug',
        gender: 'male',
        clusterName: 'चालुक्य (सोलंकी) वंश',
        parichay: 'भीमदेव द्वितीय के उत्तराधिकारी और चालुक्य/सोलंकी वंश के अंतिम राजा। इनके बाद सत्ता पूरी तरह से वाघेलाओं के हाथ में आ गई।'
    },

    // ----------------------------------------------------
    // VAGHELA (BAGHEL) DYNASTY (Branch of Chalukya)
    // ----------------------------------------------------
    {
        id: 'arnoraja_vaghela',
        name: 'अर्णोराज वाघेला (बघेल)',
        subtitle: 'वाघेला वंश के संस्थापक पुरुष',
        parent: 'tribhuvanapala_chalukya',
        yug: 'kaliyug',
        gender: 'male',
        clusterName: 'बघेल (वाघेला) वंश',
        parichay: 'कुमारपाल सोलंकी के दरबार में सामंत। सम्राट कुमारपाल ने इनकी बहादुरी से प्रसन्न होकर इन्हें "व्याघ्रपल्ली" (बाघ की मांद) गाँव जागीर में दिया था, जिससे इनका नाम वाघेला (बघेल) पड़ा।'
    },
    {
        id: 'lavanaprasada_vaghela',
        name: 'लवणप्रसाद वाघेला',
        subtitle: 'धोलका के शासक/सामंत',
        parent: 'arnoraja_vaghela',
        yug: 'kaliyug',
        gender: 'male',
        clusterName: 'बघेल (वाघेला) वंश',
        parichay: 'अर्णोराज के पुत्र। सोलंकी राजा भीमदेव द्वितीय के शासनकाल में जब साम्राज्य कमजोर पड़ा, तो इन्होंने धोलका में रहकर कई विद्रोहियों से राज्य की रक्षा की।'
    },
    {
        id: 'viradhavala_vaghela',
        name: 'वीरधवल वाघेला',
        subtitle: 'गुजरात के रक्षक',
        parent: 'lavanaprasada_vaghela',
        yug: 'kaliyug',
        gender: 'male',
        clusterName: 'बघेल (वाघेला) वंश',
        parichay: 'लवणप्रसाद के पुत्र। इन्होंने गुजरात पर हुए विदेशी हमलों और स्थानीय विद्रोहों को कुचलने में अहम भूमिका निभाई।'
    },
    {
        id: 'visaladeva_vaghela',
        name: 'विशालदेव वाघेला',
        subtitle: 'वाघेला वंश के प्रथम स्वतंत्र राजा (1244 ई.)',
        parent: 'viradhavala_vaghela',
        yug: 'kaliyug',
        gender: 'male',
        clusterName: 'बघेल (वाघेला) वंश',
        parichay: 'इन्होंने 1244 ई. में सोलंकी राजा त्रिभुवनपाल द्वितीय से सत्ता अपने हाथों में लेकर गुजरात में स्वतंत्र वाघेला (बघेल) राजवंश की स्थापना की।'
    },
    {
        id: 'arjunadeva_vaghela',
        name: 'अर्जुनदेव वाघेला',
        subtitle: 'वाघेला सम्राट',
        parent: 'visaladeva_vaghela',
        yug: 'kaliyug',
        gender: 'male',
        clusterName: 'बघेल (वाघेला) वंश',
    },
    {
        id: 'sarangadeva_vaghela',
        name: 'सारंगदेव वाघेला',
        subtitle: 'वाघेला सम्राट',
        parent: 'arjunadeva_vaghela',
        yug: 'kaliyug',
        gender: 'male',
        clusterName: 'बघेल (वाघेला) वंश',
    },
    {
        id: 'karna_vaghela',
        name: 'कर्णदेव वाघेला (करन घेलो)',
        subtitle: 'अंतिम वाघेला सम्राट (गुजरात)',
        parent: 'sarangadeva_vaghela',
        yug: 'kaliyug',
        gender: 'male',
        isProminent: true,
        clusterName: 'बघेल (वाघेला) वंश',
        parichay: 'गुजरात के अंतिम हिंदू और वाघेला सम्राट। 1304 ई. में अलाउद्दीन खिलजी के आक्रमण के कारण इन्हें हार का सामना करना पड़ा। इनके बाद बघेल वंश मध्य भारत (बघेलखंड) की ओर विस्थापित हो गया।'
    },
    {
        id: 'baghelkhand_rulers',
        name: 'रीवा (बघेलखंड) राजवंश',
        subtitle: 'मध्य प्रदेश में बघेल सत्ता',
        parent: 'karna_vaghela',
        yug: 'kaliyug',
        gender: 'male',
        clusterName: 'बघेल (वाघेला) वंश',
        parichay: 'गुजरात पतन के बाद, बघेल वंश के योद्धाओं ने मध्य भारत में आकर अपना राज्य स्थापित किया, जिसे आज बघेलखंड (रीवा, सतना, कोठी आदि) के नाम से जाना जाता है। राजा रामचंद्र सिंह, ठाकुर रणमत सिंह और महाराजा मार्तंड सिंह इसी महान वंश में हुए।'
    },





    // ----------------------------------------------------
    // CHAHAMANA (CHAUHAN) DYNASTY OF SHAKAMBHARI / AJMER
    // ----------------------------------------------------
    {
        id: 'chahamana_hero',
        name: 'वीर चाहमान',
        subtitle: 'वंश के मूल पुरुष',
        parent: 'chauhan',
        yug: 'kaliyug',
        parichay: 'अग्निकुंड से अंतिम रूप में चार भुजाओं के साथ उत्पन्न मूल पुरुष, जिनसे चौहान (चाहमान) वंश चला।'
    },
    {
        id: 'vasudeva_chauhan',
        name: 'वासुदेव चौहान',
        subtitle: 'सांभर राज्य के संस्थापक (551 ई.)',
        parent: 'chahamana_hero',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश',
        parichay: 'चौहान वंश के प्रथम ऐतिहासिक राजा। इन्होंने नागौर (अहिच्छत्रपुर) को राजधानी बनाया और सांभर झील का निर्माण करवाया।'
    },
    {
        id: 'samantaraja_chauhan',
        name: 'सामंतराज',
        subtitle: 'वासुदेव के उत्तराधिकारी',
        parent: 'vasudeva_chauhan',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश'
    },
    {
        id: 'govindaraja_1_chauhan',
        name: 'गोविंदराज (प्रथम)',
        subtitle: 'चौहान राजा',
        parent: 'samantaraja_chauhan',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश'
    },
    {
        id: 'simharaja_chauhan',
        name: 'सिंहराज',
        subtitle: 'प्रथम \'महाराजाधिराज\'',
        parent: 'govindaraja_1_chauhan',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश',
        parichay: 'गुर्जर-प्रतिहारों की अधीनता त्यागकर चौहानों को एक स्वतंत्र शक्ति बनाया।'
    },
    {
        id: 'vigraharaja_2_chauhan',
        name: 'विग्रहराज (द्वितीय)',
        subtitle: 'सिंहराज के पुत्र',
        parent: 'simharaja_chauhan',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश'
    },
    {
        id: 'ajayaraja_2_chauhan',
        name: 'अजयराज (द्वितीय)',
        subtitle: 'अजमेर के संस्थापक (1113 ई.)',
        parent: 'vigraharaja_2_chauhan',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश',
        parichay: 'इन्होंने \'अजयमेरु\' (अजमेर) नगर बसाया और उसे चौहान साम्राज्य की नई राजधानी बनाया।'
    },
    {
        id: 'arnoraja_chauhan',
        name: 'अर्णोराज (आनाजी)',
        subtitle: 'महान चौहान राजा',
        parent: 'ajayaraja_2_chauhan',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश',
        parichay: 'तुर्कों को हराकर अजमेर में आनासागर झील का निर्माण करवाया।'
    },
    {
        id: 'jagaddeva_chauhan',
        name: 'जगद्देव',
        subtitle: 'अर्णोराज के पुत्र',
        parent: 'arnoraja_chauhan',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश'
    },
    {
        id: 'vigraharaja_4_chauhan',
        name: 'विग्रहराज चतुर्थ (बीसलदेव)',
        subtitle: 'चौहान वंश का स्वर्ण काल',
        parent: 'arnoraja_chauhan',
        yug: 'kaliyug',
        isProminent: true,
        parichay: 'इनका शासनकाल सपादलक्ष चौहानों का \'स्वर्ण काल\' माना जाता है। तोमरों से दिल्ली छीनी। ये \'हरिकेलि नाटक\' के रचयिता और एक महान विद्वान थे।'
    },
    {
        id: 'someshvara_chauhan',
        name: 'सोमेश्वर',
        subtitle: 'अर्णोराज के पुत्र',
        parent: 'arnoraja_chauhan',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश'
    },
    {
        id: 'karpuradevi_queen',
        name: 'रानी कर्पूरी देवी',
        subtitle: 'पृथ्वीराज की माता',
        parent: '',
        spouseOf: 'someshvara_chauhan',
        yug: 'kaliyug',
        parichay: 'कलचुरी राजकुमारी। पति की मृत्यु के बाद बालक पृथ्वीराज की संरक्षिका बनीं और कुशलता से राज्य संभाला।'
    },
    {
        id: 'prithviraj_3_chauhan',
        name: 'सम्राट पृथ्वीराज चौहान',
        subtitle: 'अंतिम महान हिंदू सम्राट',
        parent: 'someshvara_chauhan',
        mother: 'karpuradevi_queen',
        yug: 'kaliyug',
        isProminent: true,
        parichay: 'भारत के सबसे प्रसिद्ध शूरवीर। तराइन के प्रथम युद्ध (1191) में मुहम्मद गौरी को हराया। तराइन के द्वितीय युद्ध (1192) में वीरगति को प्राप्त हुए।'
    },
    {
        id: 'hariraja_chauhan',
        name: 'हरिराज',
        subtitle: 'पृथ्वीराज के भाई',
        parent: 'someshvara_chauhan',
        mother: 'karpuradevi_queen',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश'
    },
    {
        id: 'govindaraja_4_chauhan',
        name: 'गोविंदराज (चतुर्थ)',
        subtitle: 'रणथंभौर चौहान वंश के संस्थापक',
        parent: 'prithviraj_3_chauhan',
        yug: 'kaliyug',
        clusterName: 'चौहान (चाहमान) वंश',
        parichay: 'पृथ्वीराज के पुत्र, जिन्होंने रणथंभौर जाकर एक नए चौहान राज्य की नींव रखी।'
    },
    {
        id: 'anuraj_chauhan_hada_ancestor',
        name: 'अनुराज चौहान',
        subtitle: 'हाड़ा वंश के पूर्वज',
        parent: 'vigraharaja_4_chauhan',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        parichay: 'अजमेर के महान शासक विग्रहराज चतुर्थ (बीसलदेव) के पुत्र। इन्हीं के वंशजों से आगे चलकर हाड़ा चौहान शाखा का निर्माण हुआ।'
    },
    {
        id: 'ishtpal_chauhan',
        name: 'इष्टपाल चौहान',
        subtitle: 'बम्बावदा के शासक',
        parent: 'anuraj_chauhan_hada_ancestor',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        parichay: 'अनुराज के पुत्र। इन्होंने मेवाड़ के पास बम्बावदा पर अधिकार किया। ये एक वीर योद्धा थे।'
    },
    {
        id: 'rao_hada_chauhan',
        name: 'राव हाड़ा (हड़राव)',
        subtitle: 'हाड़ा शाखा के नाम-स्रोत',
        parent: 'ishtpal_chauhan',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        parichay: 'इष्टपाल के वंशज। ये इतने प्रतापी थे कि इनके नाम पर ही इस चौहान शाखा का नाम "हाड़ा" (Hada) पड़ गया।'
    },
    {
        id: 'rao_deva_hada',
        name: 'राव देवा हाड़ा',
        subtitle: 'हाड़ौती (बूंदी) के संस्थापक',
        parent: 'rao_hada_chauhan',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        isProminent: true,
        parichay: 'सन् 1241 ई. में राव देवा ने मीणा सरदारों को पराजित कर "बूंदी" राज्य की स्थापना की। इन्होंने ही कोटा क्षेत्र को भी जीता और इस पूरे क्षेत्र का नाम इनके वंश के कारण "हाड़ौती" (Hadoti) पड़ा।'

}

    ,
    {
        id: 'rao_samar_singh_hada',
        name: 'राव समर सिंह हाड़ा',
        subtitle: 'कोटा क्षेत्र के विजेता',
        parent: 'rao_deva_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        parichay: 'राव देवा के पुत्र। इन्होंने कोटिया भीलों को पराजित कर कोटा क्षेत्र पर अधिकार किया और हाड़ौती साम्राज्य का विस्तार किया।'
    },
    {
        id: 'rao_napuji_hada',
        name: 'राव नापूजी हाड़ा',
        subtitle: 'बूंदी शासक',
        parent: 'rao_samar_singh_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश'
    },
    {
        id: 'rao_bando_hada',
        name: 'राव बांडो हाड़ा',
        subtitle: 'बूंदी शासक',
        parent: 'rao_napuji_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश'
    },
    {
        id: 'rao_narayan_das_hada',
        name: 'राव नारायण दास हाड़ा',
        subtitle: 'बूंदी शासक',
        parent: 'rao_bando_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश'
    },
    {
        id: 'rao_suraj_mal_hada',
        name: 'राव सूरजमल हाड़ा',
        subtitle: 'बूंदी शासक',
        parent: 'rao_narayan_das_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश'
    },
    {
        id: 'rao_surjan_hada',
        name: 'राव सुरजन हाड़ा',
        subtitle: 'रणथंभौर के किलेदार',
        parent: 'rao_suraj_mal_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        isProminent: true,
        parichay: 'ये बहुत प्रसिद्ध हाड़ा शासक थे जिनके पास रणथंभौर का अभेद्य किला था। 1569 ई. में इन्होंने सम्राट अकबर से संधि की थी। मुगलों के प्रमुख सेनापति बने।'
    },
    {
        id: 'rao_bhoj_hada',
        name: 'राव भोज हाड़ा',
        subtitle: 'बूंदी शासक',
        parent: 'rao_surjan_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश'
    },
    {
        id: 'rao_ratan_singh_hada',
        name: 'राव रतन सिंह हाड़ा',
        subtitle: 'मुगलों के महान सेनापति',
        parent: 'rao_bhoj_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        isProminent: true,
        parichay: 'जहांगीर और शाहजहां के समय के महान सेनापति। जहांगीर ने इन्हें रामराज की उपाधि दी थी और बुरहानपुर का सूबेदार बनाया था। इन्हीं के समय कोटा को अलग रियासत बनाया गया।'
    },
    {
        id: 'rao_chhatrasal_hada',
        name: 'राव छतरसाल (शत्रुशाल)',
        subtitle: 'सामूगढ़ के वीर',
        parent: 'rao_ratan_singh_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        isProminent: true,
        parichay: 'शाहजहां के वफादार। औरंगजेब के खिलाफ दारा शिकोह की तरफ से लड़ते हुए 1658 ई. में सामूगढ़ के युद्ध में वीरगति को प्राप्त हुए थे।'
    },
    {
        id: 'rao_bhao_singh_hada',
        name: 'राव भाव सिंह हाड़ा',
        subtitle: 'बूंदी शासक',
        parent: 'rao_chhatrasal_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश'
    },
    {
        id: 'rao_madho_singh_kota',
        name: 'राव माधो सिंह हाड़ा',
        subtitle: 'कोटा के प्रथम स्वतंत्र शासक',
        parent: 'rao_ratan_singh_hada',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        isProminent: true,
        parichay: 'राव रतन सिंह के पुत्र। 1631 ई. में मुगल सम्राट शाहजहां के फरमान से कोटा को बूंदी से अलग कर एक स्वतंत्र राज्य बना दिया गया और माधो सिंह इसके पहले राजा बने।'
    },
    {
        id: 'rao_mukund_singh_kota',
        name: 'राव मुकुंद सिंह हाड़ा',
        subtitle: 'कोटा शासक',
        parent: 'rao_madho_singh_kota',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        parichay: 'इन्होंने मुकुंदरा की पहाड़ियों में मुकुंदगढ़ बनवाया था। ये भी सामूगढ़ के युद्ध में लड़े और वीरगति को प्राप्त हुए।'
    },
    {
        id: 'maharao_bhim_singh_kota',
        name: 'महाराव भीम सिंह प्रथम',
        subtitle: 'कोटा के प्रतापी शासक',
        parent: 'rao_mukund_singh_kota',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        parichay: 'इन्होंने अपना नाम कृष्णदास रख लिया था और कोटा का नाम बदलकर नंदग्राम कर दिया था। ये बहुत शक्तिशाली शासक थे।'
    },
    {
        id: 'maharao_umed_singh_kota',
        name: 'महाराव उम्मेद सिंह प्रथम',
        subtitle: 'झाला जालिम सिंह का युग',
        parent: 'maharao_bhim_singh_kota',
        yug: 'kaliyug',
        clusterName: 'हाड़ा चौहान वंश',
        parichay: 'इनके शासनकाल में कोटा का वास्तविक राज-काज इनके महान दीवान झाला जालिम सिंह चलाते थे, जिन्होंने कोटा को मराठों और पिंडारियों के विनाशकारी हमलों से बचाया था।'
    }

    ,
    {
        id: 'birla_khap',
        name: 'बिड़ला (Birla)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'somani_khap',
        name: 'सोमानी (Somani)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'baheti_khap',
        name: 'बाहेती (Baheti)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'kabra_khap',
        name: 'काबरा (Kabra)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'daga_khap',
        name: 'डागा (Daga)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'malpani_khap',
        name: 'मालपानी (Malpani)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'rathi_khap',
        name: 'राठी (Rathi)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'bhandari_maheshwari_khap',
        name: 'भंडारी (Bhandari)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'kothari_maheshwari_khap',
        name: 'कोठारी (Kothari)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'jhanwar_khap',
        name: 'झंवर (Jhanwar)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'toshniwal_khap',
        name: 'तोषनीवाल (Toshniwal)',
        subtitle: 'माहेश्वरी खाप',
        parent: 'sujansen_maheshwari',
        yug: 'kaliyug',
        clusterName: 'माहेश्वरी वंश'
    },
    {
        id: 'rawat_khandelwal_khap',
        name: 'रावत (Rawat)',
        subtitle: 'खंडेलवाल वैश्य गोत्र',
        parent: 'khadgalsen_khandela',
        yug: 'kaliyug',
        clusterName: 'खंडेलवाल वंश'
    },
    {
        id: 'jhalani_khandelwal_khap',
        name: 'झालानी (Jhalani)',
        subtitle: 'खंडेलवाल वैश्य गोत्र',
        parent: 'khadgalsen_khandela',
        yug: 'kaliyug',
        clusterName: 'खंडेलवाल वंश'
    },
    {
        id: 'dangayach_khandelwal_khap',
        name: 'डंगायच (Dangayach)',
        subtitle: 'खंडेलवाल वैश्य गोत्र',
        parent: 'khadgalsen_khandela',
        yug: 'kaliyug',
        clusterName: 'खंडेलवाल वंश'
    },
    {
        id: 'natani_khandelwal_khap',
        name: 'नटाणी (Natani)',
        subtitle: 'खंडेलवाल वैश्य गोत्र',
        parent: 'khadgalsen_khandela',
        yug: 'kaliyug',
        clusterName: 'खंडेलवाल वंश'
    },
    {
        id: 'koolwal_khandelwal_khap',
        name: 'कूलवाल (Koolwal)',
        subtitle: 'खंडेलवाल वैश्य गोत्र',
        parent: 'khadgalsen_khandela',
        yug: 'kaliyug',
        clusterName: 'खंडेलवाल वंश'
    },
    {
        id: 'kasliwal_sarawagi_khap',
        name: 'कासलीवाल (Kasliwal)',
        subtitle: 'खंडेलवाल जैन (सरावगी)',
        parent: 'khadgalsen_khandela',
        yug: 'kaliyug',
        clusterName: 'खंडेलवाल वंश'
    },
    {
        id: 'chhabra_sarawagi_khap',
        name: 'छाबड़ा (Chhabra)',
        subtitle: 'खंडेलवाल जैन (सरावगी)',
        parent: 'khadgalsen_khandela',
        yug: 'kaliyug',
        clusterName: 'खंडेलवाल वंश'
    },
    {
        id: 'patni_sarawagi_khap',
        name: 'पाटनी (Patni)',
        subtitle: 'खंडेलवाल जैन (सरावगी)',
        parent: 'khadgalsen_khandela',
        yug: 'kaliyug',
        clusterName: 'खंडेलवाल वंश'
    }

    ,
    {
        id: 'rao_lakshman_nadol',
        name: 'राव लक्ष्मण (लाखन)',
        subtitle: 'नाडोल चौहान संस्थापक',
        parent: 'samantaraja_chauhan',
        yug: 'kaliyug',
        clusterName: 'नाडोल चौहान वंश',
        parichay: 'इन्होंने अजमेर/शाकम्भरी के मुख्य चौहान वंश से अलग होकर नाडोल (पाली, राजस्थान) में चौहान साम्राज्य की स्थापना की। यहीं से बाद में सोनगरा और देवड़ा शाखाएं निकलीं।'
    },
    {
        id: 'alhana_nadol',
        name: 'राव आल्हण',
        subtitle: 'नाडोल शासक',
        parent: 'rao_lakshman_nadol',
        yug: 'kaliyug',
        clusterName: 'नाडोल चौहान वंश',
        parichay: 'नाडोल के प्रसिद्ध शासक। इन्हीं के पुत्रों से जालोर और सिरोही के राजवंश चले।'
    },
    {
        id: 'kirtipal_songara',
        name: 'कीर्तिपाल चौहान (कीतू)',
        subtitle: 'सोनगरा चौहान संस्थापक',
        parent: 'alhana_nadol',
        yug: 'kaliyug',
        clusterName: 'सोनगरा चौहान वंश',
        isProminent: true,
        parichay: 'राव आल्हण के पुत्र। इन्होंने 1181 ई. में जालोर (स्वर्णगिरी) पर अधिकार किया और सोनगरा चौहान शाखा की स्थापना की। स्वर्णगिरी किले के कारण ही ये "सोनगरा" कहलाए।'
    },
    {
        id: 'samarasimha_songara',
        name: 'समर सिंह सोनगरा',
        subtitle: 'जालोर शासक',
        parent: 'kirtipal_songara',
        yug: 'kaliyug',
        clusterName: 'सोनगरा चौहान वंश'
    },
    {
        id: 'udayasimha_songara',
        name: 'उदय सिंह सोनगरा',
        subtitle: 'महान जालोर शासक',
        parent: 'samarasimha_songara',
        yug: 'kaliyug',
        clusterName: 'सोनगरा चौहान वंश',
        parichay: 'जालोर के बहुत प्रतापी शासक, जिन्होंने दिल्ली सल्तनत के इल्तुतमिश को पीछे धकेला था।'
    },
    {
        id: 'man_singh_deora_ancestor',
        name: 'मान सिंह देवड़ा',
        subtitle: 'देवड़ा शाखा के मूल',
        parent: 'samarasimha_songara',
        yug: 'kaliyug',
        clusterName: 'देवड़ा चौहान वंश',
        parichay: 'सोनगरा चौहानों (समर सिंह) के वंशज, जिनके नाम या वंशक्रम से "देवड़ा" (Deora) शाखा का आरंभ हुआ, जिन्होंने बाद में सिरोही पर राज किया।'
    },
    {
        id: 'rao_lumbha_deora',
        name: 'राव लुम्भा देवड़ा',
        subtitle: 'सिरोही राज्य के संस्थापक',
        parent: 'man_singh_deora_ancestor',
        yug: 'kaliyug',
        clusterName: 'देवड़ा चौहान वंश',
        isProminent: true,
        parichay: '1311 ई. में राव लुम्भा ने परमारों को हराकर आबू और चंद्रावती पर अधिकार किया और देवड़ा चौहान साम्राज्य की स्थापना की।'
    },
    {
        id: 'rao_surtan_deora',
        name: 'राव सुरताण देवड़ा',
        subtitle: 'सिरोही के प्रतापी शासक',
        parent: 'rao_lumbha_deora',
        yug: 'kaliyug',
        clusterName: 'देवड़ा चौहान वंश',
        isProminent: true,
        parichay: 'महाराणा प्रताप के समकालीन। इन्होंने 1583 में "दत्ताणी के युद्ध" में अकबर की सेना को बुरी तरह हराया था।'
    },
    {
        id: 'chachigadeva_songara',
        name: 'चाचिगदेव सोनगरा',
        subtitle: 'जालोर शासक',
        parent: 'udayasimha_songara',
        yug: 'kaliyug',
        clusterName: 'सोनगरा चौहान वंश'
    },
    {
        id: 'samantasimha_songara',
        name: 'सामंत सिंह सोनगरा',
        subtitle: 'जालोर शासक',
        parent: 'chachigadeva_songara',
        yug: 'kaliyug',
        clusterName: 'सोनगरा चौहान वंश'
    },
    {
        id: 'kanhadadeva_songara',
        name: 'कान्हड़देव सोनगरा',
        subtitle: 'जालोर के महान रक्षक',
        parent: 'samantasimha_songara',
        yug: 'kaliyug',
        clusterName: 'सोनगरा चौहान वंश',
        isProminent: true,
        parichay: 'जालोर के सबसे महान वीर शासक। इन्होंने 1311 ई. में अलाउद्दीन खिलजी की विशाल सेना का डटकर सामना किया और जालोर के युद्ध (शाका) में वीरगति को प्राप्त हुए। इनका शौर्य "कान्हड़दे प्रबंध" में वर्णित है।'
    },
    {
        id: 'viramdeo_songara',
        name: 'वीरमदेव सोनगरा',
        subtitle: 'कान्हड़देव के पुत्र',
        parent: 'kanhadadeva_songara',
        yug: 'kaliyug',
        clusterName: 'सोनगरा चौहान वंश',
        parichay: 'अपने पिता के साथ जालोर रक्षा में अदम्य साहस दिखाया। अलाउद्दीन खिलजी की पुत्री फिरोजा इनसे प्रेम करती थी, लेकिन वीरमदेव ने मुगलों/तुर्कों से रिश्ता जोड़ने से इंकार कर दिया और वीरगति को चुना।'
    },
    {
        id: 'khinchi_chauhan_ancestor',
        name: 'खींची चौहान शाखा',
        subtitle: 'मालवा/गागरोन शासक',
        parent: 'samantaraja_chauhan',
        yug: 'kaliyug',
        clusterName: 'खींची चौहान वंश',
        parichay: 'चौहानों की यह वीर शाखा मालवा और गागरोन (झालावाड़) क्षेत्र में बहुत शक्तिशाली रही।'
    },
    {
        id: 'sant_pipaji_khinchi',
        name: 'संत पीपाजी (प्रतापराव खींची)',
        subtitle: 'महान भक्त एवं शासक',
        parent: 'khinchi_chauhan_ancestor',
        yug: 'kaliyug',
        clusterName: 'खींची चौहान वंश',
        isProminent: true,
        parichay: 'गागरोन के खींची चौहान राजा, जो राजपाट त्यागकर रामानंद जी के शिष्य बन गए और महान संत "पीपाजी" कहलाए। दर्जी समाज इन्हें अपना आराध्य मानता है।'
    }
];

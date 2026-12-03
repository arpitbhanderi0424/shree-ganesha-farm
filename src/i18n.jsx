import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const rows = [
  ["હોમ","Home","होम"],["અમારી ઓળખ","About","हमारे बारे में"],["ગેલેરી","Gallery","गैलरी"],["સ્થળ","Venue","स्थल"],["પેકેજ","Packages","पैकेज"],["સુવિધાઓ","Services","सुविधाएँ"],["સંપર્ક","Contact","संपर्क"],
  ["શ્રી ગણેશ ફાર્મ","Shree Ganesha Farm","श्री गणेश फार्म"],["મોટા વરાછા · સુરત","Mota Varachha · Surat","मोटा वराछा · सूरत"],["મેનુ બંધ કરો","Close menu","मेन्यू बंद करें"],["મેનુ ખોલો","Open menu","मेन्यू खोलें"],["મુખ્ય નેવિગેશન","Main navigation","मुख्य नेविगेशन"],["ભાષા પસંદ કરો","Choose language","भाषा चुनें"],["તારીખ પૂછો","Check your date","तारीख पूछें"],["દરેક પ્રસંગનું પોતાનું આંગણું","A place for every celebration","हर उत्सव का अपना आँगन"],
  ["તમારા પરિવારના ખાસ દિવસો માટે એક ખુલ્લું, ઉષ્માભર્યું સ્થળ.","An open, welcoming place for the days your family will remember.","आपके परिवार के खास दिनों के लिए एक खुली, आत्मीय जगह।"],["મળવા આવો","Come visit","मिलने आइए"],["દરરોજ · સવારે 8:30 થી રાત્રે 8","Daily · 8:30 am to 8 pm","रोज़ · सुबह 8:30 से रात 8 बजे तक"],["ચાલો વાત કરીએ","Let’s talk","बात करें"],["WhatsApp પર સંદેશ ↗","Message on WhatsApp ↗","WhatsApp पर संदेश ↗"],["તમારા પ્રસંગની વાત કરીએ","Let’s plan your celebration","आपके आयोजन की बात करें"],["નીચે જુઓ","Scroll to explore","नीचे देखें"],
  ["જ્યાં પ્રસંગો","Where celebrations","जहाँ उत्सव"],["ઘરના લાગે.","feel like home.","अपने-से लगते हैं।"],["પરિવાર, મિત્રો અને યાદ રહી જાય એવી પળો માટે એક ખુલ્લું આંગણું.","An open courtyard for family, friends, and moments worth remembering.","परिवार, दोस्तों और यादगार पलों के लिए एक खुला आँगन।"],["સગાઈ","Engagement","सगाई"],["મહેંદી","Mehndi","मेहंदी"],["સંગીત","Sangeet","संगीत"],["લગ્ન","Wedding","शादी"],["રિસેપ્શન","Reception","रिसेप्शन"],["તમારી ઉજવણી","Your celebration","आपका उत्सव"],
  ["આંગણું તમારું","Your courtyard","आपका आँगन"],["પહેલી મુલાકાતથી","From the first visit","पहली मुलाक़ात से"],["મંડપ સુધી.","to the mandap.","मंडप तक।"],["ઉજવણીનો દિવસ અનેક નાની નાની યાદોથી બને છે. શ્રી ગણેશ ફાર્મમાં ખુલ્લી લોન, ઓળખીતું આતિથ્ય અને તમારા પરિવારની રીત પ્રમાણે ગોઠવાયેલી જગ્યા—બધું એક જ સરનામે.","A celebration is made of many little moments. At Shree Ganesha Farm, an open lawn, a warm welcome, and a space arranged around your family’s traditions come together at one address.","उत्सव का दिन कई छोटी-छोटी यादों से बनता है। श्री गणेश फार्म में खुला लॉन, आत्मीय स्वागत और आपके परिवार की परंपराओं के अनुसार सजा स्थान—सब एक ही पते पर।"],["અમારી ઓળખ","Our story","हमारी पहचान"],["સ્થળની ઝલક જુઓ","Explore the farm","फार्म की झलक देखें"],
  ["તમારા પ્રસંગ માટે તૈયાર","Made for your celebration","आपके आयोजन के लिए तैयार"],["તમારી ઉજવણીનું પોતીકું દૃશ્ય.","A setting that feels like yours.","आपके उत्सव का अपना-सा माहौल।"],["ખુલ્લી લોનથી લઈને ફાર્મના પ્રવેશદ્વાર સુધી, દરેક ખૂણામાં તમારા દિવસને ગોઠવવાની જગ્યા છે.","From the open lawn to the farm entrance, every corner gives your day room to take shape.","खुले लॉन से फार्म के प्रवेशद्वार तक, हर कोना आपके दिन को सजाने की जगह देता है।"],["ખુલ્લી લોન","Open lawn","खुला लॉन"],["ફાર્મનું પ્રવેશદ્વાર","Farm entrance","फार्म का प्रवेशद्वार"],["સાથે ગોઠવાયેલી વ્યવસ્થા","Thoughtful arrangements","साथ मिलकर की गई व्यवस्था"],["આંગણું તમારું.<br/>વ્યવસ્થા અમારી.","Your celebration.<br/>Our thoughtful support.","आँगन आपका।<br/>व्यवस्था हमारी।"],["તમારા પ્રસંગને સરળતાથી ગોઠવવા માટેની વાત એક મુલાકાતથી શરૂ કરીએ.","Let’s begin with a visit and talk through what will make your celebration easier.","आपके आयोजन को सहज बनाने की बात एक मुलाक़ात से शुरू करें।"],["મંડપ, બેઠક અને ભોજનની ગોઠવણ માટે.","For arranging the mandap, seating, and dining.","मंडप, बैठने और भोजन की व्यवस्था के लिए।"],["તૈયારીના રૂમ","Preparation rooms","तैयारी के कमरे"],["કુટુંબ માટે આરામથી તૈયાર થવાની જગ્યા.","A comfortable place for the family to get ready.","परिवार के तैयार होने के लिए आरामदायक जगह।"],["સજાવટ અને ભોજન","Decor and dining","सजावट और भोजन"],["તમારી પસંદની વ્યવસ્થા વિશે વાત કરીએ.","Let’s discuss the arrangements you have in mind.","आपकी पसंद की व्यवस्था पर बात करें।"],
  ["આંગણું,","A courtyard","एक आँगन,"],["આવકાર માટે.","made to welcome.","स्वागत के लिए।"],["તમારા પ્રસંગને તમારી રીતે જીવવા માટેનું ખુલ્લું સ્થળ.","An open venue where you can celebrate in your own way.","आपके अंदाज़ में उत्सव मनाने के लिए खुला स्थान।"],["ગુજરાતી પ્રસંગો,","Gujarati celebrations,","गुजराती उत्सव,"],["પોતાના આંગણામાં.","in a place of your own.","अपने आँगन में।"],["લગ્ન એટલે ફક્ત એક દિવસ નહીં—એમાં પરિવારની મુલાકાતો, રીતરિવાજો, સંગીત અને સાથે વિતાવેલી ઘડીઓ છે. શ્રી ગણેશ ફાર્મ એ બધાને એક જ જગ્યાએ માણવા માટેનું આંગણું છે.","A wedding is more than one day—it is family gathering, traditions, music, and time spent together. Shree Ganesha Farm is a courtyard to bring those moments together.","शादी सिर्फ़ एक दिन नहीं—परिवार का मिलना, रीति-रिवाज़, संगीत और साथ बिताए पल भी हैं। श्री गणेश फार्म इन सबको एक जगह मनाने का आँगन है।"],["મોટા વરાછામાં આવેલું આ સ્થળ ખુલ્લી લોન અને ફાર્મના આગવા પ્રવેશ સાથે તમારા પરિવારને પોતાની રીતે ઉજવણી કરવાની જગ્યા આપે છે.","Located in Mota Varachha, the open lawn and distinctive entrance give your family room to celebrate your way.","मोटा वराछा में स्थित यह खुला लॉन और खास प्रवेशद्वार आपके परिवार को अपने ढंग से उत्सव मनाने की जगह देता है।"],["મુલાકાત ગોઠવો","Arrange a visit","मुलाक़ात तय करें"],["આવકાર,","Welcome,","स्वागत,"],["વ્યવસ્થા અને","care, and","व्यवस्था और"],["યાદ.","memories.","यादें।"],["સ્થળની મુલાકાતે આવીને લોન અને ઉપલબ્ધ સુવિધાઓ તમારી આંખે જુઓ. તમારા પ્રસંગની તારીખ અને ગોઠવણ વિશે સાથે વાત કરીએ.","Visit to see the lawn and available facilities for yourself. We can talk through your date and plans together.","आकर लॉन और उपलब्ध सुविधाएँ खुद देखें। आपके आयोजन की तारीख और व्यवस्था पर साथ बात करें।"],["ફાર્મની વાત","A little about the farm","फार्म की बात"],["યાદ બની રહે એવી શરૂઆત.","A memorable beginning.","यादगार शुरुआत।"],["આવકાર","A warm welcome","आत्मीय स्वागत"],["મુલાકાત માટે સરળતાથી સંપર્ક કરો.","Get in touch to arrange a visit.","मुलाक़ात तय करने के लिए संपर्क करें।"],["ખુલ્લી જગ્યા","Open space","खुली जगह"],["તમારા કાર્યક્રમ મુજબ ગોઠવણ વિશે વાત કરીએ.","Let’s discuss an arrangement for your event.","आपके कार्यक्रम के अनुसार व्यवस्था पर बात करें।"],["રીત-રિવાજ અને મહેમાનો પ્રમાણે આયોજન.","A plan shaped around your traditions and guests.","रीति-रिवाज़ और मेहमानों के अनुसार योजना।"],
  ["સ્થળની એક ઝલક","A look around","एक झलक"],["ઉજવણીના","The colors of","उत्सव के"],["રંગો.","celebration.","रंग।"],["ખુલ્લી લોન, હરિયાળો પ્રવેશ અને તમારી કલ્પનાને મળતી જગ્યા.","An open lawn, a leafy entrance, and room for your ideas.","खुला लॉन, हरियाली भरा प्रवेश और आपकी कल्पना के लिए जगह।"],["ફાર્મની ગેલેરી.","A farm in frames.","फार्म की झलकियाँ।"],["આ સ્થળની મુલાકાતે આવીને તેને નજીકથી જુઓ.","Come by and experience the venue for yourself.","आकर इस जगह को करीब से देखें।"],["તમારી મુલાકાત ગોઠવો ↗","Plan your visit ↗","अपनी मुलाक़ात तय करें ↗"],["તમારી કલ્પનાનું કેનવાસ","A canvas for your ideas","आपकी कल्पना का कैनवास"],["તમારી સજાવટ અને પ્રસંગથી આંગણાને નવો રંગ આપો.","Bring the courtyard to life with your celebration and decor.","अपनी सजावट और उत्सव से आँगन को नया रंग दें।"],["વાત શરૂ કરો ↗","Let’s talk ↗","बात शुरू करें ↗"],["આ ગેલેરીમાં વધુ પ્રસંગોના ફોટા ઉમેરવાના છે.","More celebration photos will be added to this gallery.","इस गैलरी में और आयोजनों की तस्वीरें जोड़ी जाएँगी।"],["બંધ કરો","Close","बंद करें"],
  ["એક આંગણું · અનેક પ્રસંગો","One courtyard · many occasions","एक आँगन · कई आयोजन"],["એક આંગણું.","One courtyard.","एक आँगन।"],["અનેક પ્રસંગો.","Many occasions.","कई आयोजन।"],["તમારા મહેમાનો અને કાર્યક્રમ મુજબ જગ્યા ગોઠવવાની શક્યતા.","Room to arrange the venue around your guests and event.","आपके मेहमानों और कार्यक्रम के अनुसार जगह सजाने की सुविधा।"],["સ્થળને નજીકથી જાણો","Get to know the venue","स्थल को करीब से जानें"],["તમારા પ્રસંગનું માપ.","A setting for your occasion.","आपके आयोजन के लिए जगह।"],["લોન અને ફાર્મની મુલાકાત લો. ગોઠવણ અને ઉપલબ્ધતા વિશે સ્થળ પર વાત કરી શકાય.","Visit the lawn and farm. Discuss arrangements and availability on site.","लॉन और फार्म देखें। व्यवस्था और उपलब्धता पर वहीं बात करें।"],["01 · ખુલ્લી લોન","01 · Open lawn","01 · खुला लॉन"],["તમારા કાર્યક્રમ માટે ખુલ્લી જગ્યા.","Open space for your event.","आपके कार्यक्रम के लिए खुली जगह।"],["મંડપ, બેઠક અને ભોજનની ગોઠવણ વિશે સ્થળની મુલાકાત સમયે વાત કરીએ.","Let’s discuss mandap, seating, and dining arrangements during your visit.","मुलाक़ात के समय मंडप, बैठने और भोजन की व्यवस्था पर बात करें।"],["02 · ફાર્મનું પ્રવેશદ્વાર","02 · Farm entrance","02 · फार्म का प्रवेशद्वार"],["આવકારની પહેલી છાપ.","A first impression that welcomes.","स्वागत की पहली छाप।"],["ફાર્મનો પ્રવેશ તમારા ફોટા અને મહેમાનોના સ્વાગત માટે એક આગવી પૃષ્ઠભૂમિ આપે છે.","The farm entrance makes a distinctive backdrop for photos and welcoming guests.","फार्म का प्रवेशद्वार तस्वीरों और मेहमानों के स्वागत के लिए खास पृष्ठभूमि देता है।"],["આંખે જુઓ, પછી નક્કી કરો","See it for yourself","खुद देखकर तय करें"],["સ્થળ જોવા આવો.","Come see the venue.","स्थल देखने आइए।"],["લોન, ગોઠવણ અને તમારી તારીખ વિશે રૂબરૂ વાત કરવા સંપર્ક કરો.","Get in touch to discuss the lawn, arrangements, and your date in person.","लॉन, व्यवस्था और तारीख पर आमने-सामने बात करने के लिए संपर्क करें।"],["ક્ષમતા અને ઉપલબ્ધ સુવિધાઓ સ્થળની મુલાકાત સમયે પુષ્ટિ કરશો.","Please confirm capacity and available facilities during your visit.","क्षमता और उपलब्ध सुविधाओं की पुष्टि स्थल पर आकर करें।"],
  ["મિલન","Gathering","मिलन"],["પરિવાર સાથેનો નાનો પ્રસંગ","A gathering with family","परिवार के साथ छोटा आयोजन"],["સ્થળની તારીખ અને ઉપયોગ","Venue date and use","तारीख और स्थल का उपयोग"],["લોનની ગોઠવણ વિશે વાત","Discuss lawn arrangements","लॉन की व्यवस्था पर बात"],["મૂળભૂત સુવિધાઓની વિગતો","Details of available facilities","उपलब्ध सुविधाओं की जानकारी"],["ઉજવણી","Celebration","उत्सव"],["લગ્ન અને રિસેપ્શન","Wedding and reception","शादी और रिसेप्शन"],["પ્રસંગ મુજબ સ્થળનો ઉપયોગ","Venue use for your event","आयोजन के अनुसार स्थल का उपयोग"],["બેઠક અને ભોજનની ગોઠવણ","Seating and dining arrangements","बैठने और भोजन की व्यवस्था"],["સુવિધાઓ અને સમયની ચર્ચા","Discuss facilities and timings","सुविधाओं और समय पर चर्चा"],["તમારી રીત","Your way","आपकी पसंद"],["ઘણા દિવસની ઉજવણી","A multi-day celebration","कई दिनों का उत्सव"],["એકથી વધુ પ્રસંગોની યોજના","Plan more than one event","एक से अधिक आयोजनों की योजना"],["દિવસ પ્રમાણે ગોઠવણ","Arrangements for each day","हर दिन के अनुसार व्यवस्था"],["વ્યક્તિગત આયોજનની વાત","Discuss a tailored plan","व्यक्तिगत योजना पर बात"],["તમારા પ્રસંગ પ્રમાણે","For your celebration","आपके आयोजन के अनुसार"],["મુખ્ય છે.","comes first.","सबसे अहम है।"],["તમારી જરૂરિયાત સાંભળીને સ્થળ અને વ્યવસ્થાની વાત કરીએ.","Tell us what you need, and we’ll talk through the venue and arrangements.","आपकी ज़रूरत समझकर स्थल और व्यवस्था पर बात करेंगे।"],["દરેક પરિવારની જરૂર અલગ","Every family is different","हर परिवार की ज़रूरत अलग"],["તમારા માટે કઈ ગોઠવણ?","What works for you?","आपके लिए कौन-सी व्यवस्था?"],["નીચેની વિગતો વાતની શરૂઆત છે. કિંમત, ઉપલબ્ધતા અને સુવિધાઓ માટે અમારો સંપર્ક કરો.","These details are a starting point. Contact us about pricing, availability, and facilities.","यह जानकारी शुरुआत के लिए है। कीमत, उपलब्धता और सुविधाओं के लिए संपर्क करें।"],["વિગતો પૂછો","Ask for details","जानकारी पूछें"],["બીજી કોઈ ગોઠવણ?","Have something else in mind?","कोई और योजना है?"],["તમારા પ્રસંગથી શરૂ કરીએ.","Let’s start with your plans.","आपके आयोजन से शुरुआत करें।"],["મહેમાનોની સંખ્યા, તારીખ અને કાર્યક્રમ જણાવો—તમારી જરૂર મુજબ વાત કરીશું.","Share your guest count, date, and event—we’ll discuss what you need.","मेहमानों की संख्या, तारीख और कार्यक्रम बताएँ—आपकी ज़रूरत पर बात करेंगे।"],["તમારો પ્રસંગ જણાવો ↗","Tell us about your event ↗","अपने आयोजन के बारे में बताएँ ↗"],["કોઈ નિશ્ચિત ભાવ દર્શાવ્યા નથી. કૃપા કરીને ઉપલબ્ધતા અને અંદાજ માટે સીધો સંપર્ક કરો.","No fixed prices are listed. Contact us directly for availability and an estimate.","यहाँ तय कीमतें नहीं दी गई हैं। उपलब्धता और अनुमान के लिए सीधे संपर्क करें।"],
  ["સહજ આયોજન માટે","For easier planning","आसान योजना के लिए"],["ઉજવણીની","Celebration","उत्सव की"],["ગોઠવણી.","arrangements.","व्यवस्था।"],["તમારી યોજના સાંભળીએ, પછી એક એક વ્યવસ્થા સાથે ગોઠવીએ.","We’ll hear your plans and work through the arrangements together.","आपकी योजना सुनकर हर व्यवस्था साथ मिलकर करेंगे।"],["તમારી યાદીમાંથી","From your checklist","आपकी सूची से"],["કઈ બાબતે વાત કરવી છે?","What would you like to discuss?","किस बारे में बात करें?"],["દરેક પ્રસંગ જુદો હોય છે. સ્થળની મુલાકાતે તમારી જરૂરિયાતો સાથે આવો.","Every occasion is different. Bring your plans when you visit the venue.","हर आयोजन अलग होता है। अपनी ज़रूरतों के साथ स्थल पर आइए।"],["સ્વાગત છે · શ્રી ગણેશ ફાર્મ","Welcome · Shree Ganesha Farm","स्वागत है · श्री गणेश फार्म"],["યાદગાર દિવસ","A day to remember","यादगार दिन"],["સરળતાથી શરૂ થાય.","starts simply.","आसानी से शुरू होता है।"],["તમારી તારીખ અને આયોજન વિશે વાત કરવા અમને ફોન કરો અથવા WhatsApp પર લખો.","Call or message us on WhatsApp to discuss your date and plans.","तारीख और योजना पर बात करने के लिए हमें कॉल करें या WhatsApp करें।"],
  ["આવજો,","Come by,","आइए,"],["વાત કરીએ.","let’s talk.","बात करें।"],["તમારા પ્રસંગની તારીખ, ગોઠવણ અને મુલાકાત વિશે પૂછો.","Ask us about your event date, arrangements, or a visit.","अपने आयोजन की तारीख, व्यवस्था और मुलाक़ात के बारे में पूछें।"],["ફાર્મ જોવા આવશો.","Come see the farm.","फार्म देखने आइए।"],["તમારી તારીખ જણાવો. ઉપલબ્ધતા અને સ્થળની મુલાકાત માટે અમે વાત કરીશું.","Share your date. We’ll discuss availability and a visit to the venue.","तारीख बताएँ। उपलब्धता और स्थल की मुलाक़ात पर बात करेंगे।"],["ફોન અને WhatsApp","Phone and WhatsApp","फोन और WhatsApp"],["સરનામું","Address","पता"],["મુલાકાતનો સમય","Visiting hours","मुलाक़ात का समय"],["તમારા પ્રસંગ વિશે જણાવો","Tell us about your event","अपने आयोजन के बारे में बताएँ"],["તમારું નામ","Your name","आपका नाम"],["નામ","Name","नाम"],["પ્રસંગ","Event","आयोजन"],["પસંદ કરો","Choose one","चुनें"],["મહેંદી / સંગીત","Mehndi / Sangeet","मेहंदी / संगीत"],["અન્ય પ્રસંગ","Other event","अन्य आयोजन"],["તારીખ","Date","तारीख"],["મહેમાનો","Guests","मेहमान"],["અંદાજે","Approximate","अनुमानित"],["તમારો સંદેશ","Your message","आपका संदेश"],["તમારી ગોઠવણ વિશે લખો","Tell us about your plans","अपनी योजना के बारे में लिखें"],["WhatsApp પર પૂછો ↗","Enquire on WhatsApp ↗","WhatsApp पर पूछें ↗"],["Google Maps માં દિશા જુઓ ↗","Get directions on Google Maps ↗","Google Maps पर रास्ता देखें ↗"],["તમારા દિવસની શરૂઆત અહીંથી","Start your day here","अपने दिन की शुरुआत यहाँ से"],["આંગણું તૈયાર છે.","The courtyard is ready.","आँगन तैयार है।"],["હવે પ્રસંગ તમારો.","Now make it yours.","अब आयोजन आपका है।"],["વાત શરૂ કરીએ ↗","Let’s get started ↗","बात शुरू करें ↗"],["મુલાકાત માટે આવકાર છે","You’re welcome to visit","मुलाक़ात के लिए स्वागत है"],["મુખ્ય સામગ્રી પર જાઓ","Skip to main content","मुख्य सामग्री पर जाएँ"],["ફોન કરો","Call us","कॉल करें"],
  ["ખુલ્લી જગ્યા","Open lawn","खुली जगह"],["પહેલી છાપ","First impression","पहली छाप"],["લીલાછમ પ્રવેશ · મોટા વરાછા","Leafy entrance · Mota Varachha","हरियाली भरा प्रवेश · मोटा वराछा"],["ફાર્મની ખુલ્લી લોનમાં ગોઠવાયેલી બેઠક","Seating arranged on the farm lawn","फार्म के लॉन में बैठने की व्यवस्था"],["શ્રી ગણેશ ફાર્મનું ગુલાબી પ્રવેશદ્વાર","The pink entrance of Shree Ganesha Farm","श्री गणेश फार्म का गुलाबी प्रवेशद्वार"],["ફાર્મનું સજાવટવાળું પ્રવેશદ્વાર","The decorated farm entrance","फार्म का सजा हुआ प्रवेशद्वार"],["ફાર્મની લોન પર લગ્ન માટેની બેઠક","Wedding seating on the farm lawn","फार्म के लॉन में शादी की बैठक"],["વેલીઓથી સજાયેલો પ્રવેશ","A leafy entrance","बेलों से सजा प्रवेशद्वार"],["ગુલાબી રંગનું ફાર્મ પ્રવેશદ્વાર","The farm’s pink entrance","फार्म का गुलाबी प्रवेशद्वार"],["ફાર્મનો હરિયાળો પ્રવેશ","The farm’s green entrance","फार्म का हरियाली भरा प्रवेशद्वार"],["શ્રી ગણેશ ફાર્મ · સુરત","Shree Ganesha Farm · Surat","श्री गणेश फार्म · सूरत"],["મોટું જુઓ","View larger","बड़ा देखें"],["મોટું જુઓ","View larger","बड़ा देखें"],
  ["નમસ્તે, શ્રી ગણેશ ફાર્મમાં પ્રસંગ માટે પૂછપરછ કરવી છે.","Hello, I’d like to enquire about an event at Shree Ganesha Farm.","नमस्ते, श्री गणेश फार्म में आयोजन के बारे में पूछताछ करनी है।"],["WhatsAppમાં તમારી પૂછપરછ તૈયાર છે.","Your enquiry is ready in WhatsApp.","आपकी पूछताछ WhatsApp में तैयार है।"],["હજુ નક્કી નથી","Not decided yet","अभी तय नहीं"],["નામ:","Name:","नाम:"],["પ્રસંગ:","Event:","आयोजन:"],["તારીખ:","Date:","तारीख:"],["મહેમાનો:","Guests:","मेहमान:"],["વિગતો:","Details:","विवरण:"],
];
rows.push(
  ["તમારો પ્રસંગ", "Your event", "आपका आयोजन"],
  ["આંગણું તમારું.", "Your courtyard.", "आँगन आपका।"],
  ["વ્યવસ્થા અમારી.", "We’ll take care of the details.", "व्यवस्था हमारी।"],
  ["આવો, સાથે ગોઠવીએ", "Come, let’s plan together", "आइए, साथ मिलकर योजना बनाएँ"],
  ["/ પ્રસંગ", "/ occasion", "/ आयोजन"],
  ["©", "©", "©"], ["↗", "↗", "↗"], ["↓", "↓", "↓"], ["✳", "✳", "✳"], ["×", "×", "×"], ["+", "+", "+"],
  ["+91 97127 67466", "+91 97127 67466", "+91 97127 67466"],
  ["વેલીઓથી ઘેરાયેલો શ્રી ગણેશ ફાર્મનો પ્રવેશ", "The leafy entrance to Shree Ganesha Farm", "बेलों से घिरा श्री गणेश फार्म का प्रवेशद्वार"],
  ["આવકાર · શ્રી ગણેશ ફાર્મ", "Welcome · Shree Ganesha Farm", "स्वागत · श्री गणेश फार्म"],
  ["લોનની ગોઠવણ", "Lawn setting", "लॉन की सजावट"],
  ["લીલાછમ પ્રવેશ", "Leafy entrance", "हरियाली भरा प्रवेशद्वार"],
  ["ફાર્મની લોનમાં ગોઠવાયેલી લગ્ન બેઠક", "Wedding seating on the farm lawn", "फार्म के लॉन में शादी की बैठक"],
  ["ફાર્મનું અનોખું પ્રવેશદ્વાર", "The farm’s distinctive entrance", "फार्म का खास प्रवेशद्वार"],
  ["સ્થળની મુલાકાત", "Venue visit", "स्थल की मुलाक़ात"],
  ["લોન અને સુવિધાઓ જાતે જોઈને તારીખ અને આયોજન વિશે વાત કરો.", "See the lawn and facilities, then discuss your date and plans.", "लॉन और सुविधाएँ देखकर तारीख और योजना पर बात करें।"],
  ["પ્રસંગની ગોઠવણ", "Event arrangements", "आयोजन की व्यवस्था"],
  ["તમારા કાર્યક્રમ અને મહેમાનો મુજબ બેઠક અને ઉપયોગની ચર્ચા.", "Discuss seating and venue use for your event and guests.", "अपने कार्यक्रम और मेहमानों के अनुसार बैठने और जगह के उपयोग पर बात करें।"],
  ["સજાવટ", "Decor", "सजावट"],
  ["તમારી પસંદની સજાવટ અને મંડપ અંગે સ્થળ પર વાત કરીએ.", "Discuss your decor and mandap ideas at the venue.", "सजावट और मंडप के बारे में स्थल पर बात करें।"],
  ["ભોજન", "Dining", "भोजन"],
  ["ભોજનની વ્યવસ્થા અને તમારી પસંદ વિશે સંપર્ક સમયે પૂછો.", "Ask us about dining arrangements and your preferences.", "भोजन की व्यवस्था और पसंद के बारे में पूछें।"],
  ["પરિવાર માટે રૂમની ઉપલબ્ધતા અને ઉપયોગની વિગતો જાણો.", "Ask about room availability and use for your family.", "परिवार के लिए कमरों की उपलब्धता और उपयोग के बारे में पूछें।"],
  ["સમય અને સુવિધાઓ", "Timings and facilities", "समय और सुविधाएँ"],
  ["તમારી તારીખ માટે ઉપલબ્ધ સુવિધા, સમય અને વ્યવસ્થા પુષ્ટિ કરો.", "Confirm facilities, timings, and arrangements for your date.", "अपनी तारीख के लिए सुविधाओं, समय और व्यवस्था की पुष्टि करें।"],
  ["CCTV કેમેરા", "CCTV cameras", "CCTV कैमरे"],
  ["Farm video preview","ફાર્મની વિડિયો ઝલક","फ़ार्म की वीडियो झलक"],
  ["Another look at the farm.","ફાર્મની એક વધુ ઝલક.","फ़ार्म की एक और झलक।"],
  ["Watch this farm video in the gallery.","ફાર્મના વાતાવરણનો આ વિડિયો ગેલેરીમાં જુઓ.","फ़ार्म के माहौल का यह वीडियो गैलरी में देखें।"],
  ["Farm video","ફાર્મનો વિડિયો","फ़ार्म का वीडियो"],
  ["ફાર્મમાં સુરક્ષા માટે CCTV સુવિધા ઉપલબ્ધ છે. વ્યવસ્થાની વિગતો માટે પૂછો.", "CCTV is available at the farm for added security. Contact us for details about the setup.", "अतिरिक्त सुरक्षा के लिए फ़ार्म में CCTV उपलब्ध है। व्यवस्था की जानकारी के लिए संपर्क करें।"],
  ["શ્રી ગણેશ ફાર્મ · મોટા વરાછા", "Shree Ganesha Farm · Mota Varachha", "श्री गणेश फार्म · मोटा वराछा"],
  ["શ્રી ગણેશ ફાર્મનું પ્રવેશદ્વાર", "The entrance to Shree Ganesha Farm", "श्री गणेश फार्म का प्रवेशद्वार"],
  ["ફાર્મની ઝલક", "A glimpse of the farm", "फार्म की एक झलक"],
  ["એક ઉજવણીની", "A celebration,", "एक उत्सव की"],
  ["નાની ઝલક.", "up close.", "छोटी-सी झलक।"],
  ["લાઇટથી સજાયેલું પ્રવેશદ્વાર અને ફાર્મની લોન—આ વિડિયોમાં એક પ્રસંગની ઝલક જુઓ.", "The illuminated entrance and farm lawn—see a little of the celebration in this video.", "रोशनी से सजा प्रवेशद्वार और फार्म का लॉन—इस वीडियो में आयोजन की एक झलक देखें।"],
  ["ફાર્મની લોન · સાંજની ઉજવણી.", "The farm lawn · an evening celebration.", "फार्म का लॉन · शाम का उत्सव।"],
  ["શ્રી ગણેશ ફાર્મની ઉજવણીનો વિડિયો", "A celebration at Shree Ganesha Farm", "श्री गणेश फार्म में उत्सव का वीडियो"],
  ["તમારું browser વિડિયો ચલાવી શકતું નથી.", "Your browser cannot play this video.", "आपका ब्राउज़र यह वीडियो नहीं चला सकता।"],
  ["WhatsApp પર વાત કરો", "Talk to us on WhatsApp", "WhatsApp पर बात करें"],
  ["નમસ્તે, અમારો પ્રસંગ છે—તારીખ ઉપલબ્ધતા જણાવશો?", "Hello, I’m planning an event. Could you share date availability?", "नमस्ते, हमारा आयोजन है—क्या तारीख की उपलब्धता बता सकते हैं?"],
  ["ઝડપી જવાબો", "Quick answers", "कुछ ज़रूरी जवाब"],
  ["મુલાકાત પહેલાં પૂછો.", "Before you visit.", "आने से पहले पूछें।"],
  ["સ્થળ, મુલાકાત અને આયોજન વિશે સામાન્ય પ્રશ્નો.", "A few common questions about the venue, visits, and planning.", "जगह, मुलाक़ात और योजना से जुड़े कुछ सवाल।"],
  ["ફાર્મનું સરનામું શું છે?", "Where is the farm?", "फार्म कहाँ है?"],
  ["આ શ્રી ગણેશ ફાર્મનું સરનામું છે:", "This is the address of Shree Ganesha Farm:", "श्री गणेश फार्म का पता यह है:"],
  ["મુલાકાતનો સમય શું છે?", "When can I visit?", "मुलाक़ात का समय क्या है?"],
  ["તારીખની ઉપલબ્ધતા કેવી રીતે પૂછું?", "How do I check date availability?", "तारीख की उपलब्धता कैसे पूछें?"],
  ["ક્ષમતા અને સુવિધાઓ ક્યાંથી પુષ્ટિ કરું?", "How can I confirm capacity and facilities?", "क्षमता और सुविधाओं की पुष्टि कैसे करें?"],
  ["Google Maps માં સરનામું ખોલો ↗", "Open the address in Google Maps ↗", "Google Maps में पता खोलें ↗"],
  ["દરરોજ સવારે 8:30 થી રાત્રે 8 વાગ્યા સુધી. આવતાં પહેલાં ફોન કરીને સમયની પુષ્ટિ કરો.", "Daily, 8:30 am to 8 pm. Please call ahead to confirm your visit.", "रोज़ सुबह 8:30 से रात 8 बजे तक। आने से पहले फोन करके समय पक्का कर लें।"],
  ["સંપર્ક પેજનું ફોર્મ તમારી વિગતો સાથે WhatsApp ખોલે છે. ત્યાંથી પસંદગીની તારીખ મોકલો.", "The contact form opens WhatsApp with your details. Send your preferred date there.", "संपर्क फ़ॉर्म आपकी जानकारी के साथ WhatsApp खोलता है। वहाँ अपनी पसंद की तारीख भेजें।"],
  ["ક્ષમતા અને ઉપલબ્ધ સુવિધાઓ પ્રસંગ તથા તારીખ પ્રમાણે બદલાઈ શકે છે. વિગતો માટે સીધો સંપર્ક કરો.", "Capacity and available facilities can vary by event and date. Contact the farm to confirm details.", "क्षमता और उपलब्ध सुविधाएँ आयोजन और तारीख के अनुसार बदल सकती हैं। विवरण की पुष्टि के लिए सीधे संपर्क करें।"],
);

export const languages = [
  { code: "gu", label: "ગુજરાતી" },
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
];

const dictionary = Object.fromEntries(rows.map(([gu, en, hi]) => [gu, { gu, en, hi }]));
export const LocaleContext = createContext(null);

export function detectLanguage() {
  try {
    const saved = localStorage.getItem("shree-ganesha-language");
    if (languages.some(({ code }) => code === saved)) return saved;
  } catch { /* Storage may be unavailable in private browsing. */ }
  const preferences = [...(navigator.languages || []), navigator.language || ""];
  for (const preference of preferences) {
    const code = preference.toLowerCase().split("-")[0];
    if (code === "gu" || code === "hi") return code;
    if (code === "en") return "en";
  }
  return "en";
}

export function useLocale() {
  return useContext(LocaleContext);
}

export function Trans({ children }) {
  const { t } = useLocale();
  if (typeof children !== "string") return children;
  const key = children.replace(/\s+/g, " ").trim();
  return `${/^\s/.test(children) ? " " : ""}${t(key)}${/\s$/.test(children) ? " " : ""}`;
}

export function LocaleProvider({ children }) {
  const [language, setLanguageState] = useState(detectLanguage);
  const setLanguage = useCallback((code) => {
    if (!languages.some(({ code: supported }) => supported === code)) return;
    setLanguageState(code);
    try { localStorage.setItem("shree-ganesha-language", code); } catch { /* Ignore unavailable storage. */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const value = useMemo(() => ({
    language,
    setLanguage,
    t: (key) => dictionary[key]?.[language] ?? key,
  }), [language]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

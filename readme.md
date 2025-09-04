<!-- Lec 01 (Part-02) -->
=> How to include that react js code in our files
1. Write --> React cdn in browser
2. Copy both cdn links given for React & ReactDOM.
3. Paste it in html file.
4. first one is react js code and second one is for reactDOM, same that we have created manually for some cases. 
5. All the code written in js in these links, can open in broweser.
6. So, iss way se hum apne project m la skte h react-js code ko.
7. Now can type react in console of broweser and check all the functionality.
8. If we write typeof React => object, hence proved that react is also a object, nothing else, Similary reactDOM also.

# If someone ask what is react ? 
=> Tell them, it's a js object as all know that it's js library but few of them know that library is just a fancy name, react is actual a js obj.

<!-- General Doubt -->
# Why thess both React & ReactDOM code written separatly as pacakage, not included within in one file ??

=> Bcoz React also use in app dev for android and ios as React-native, and there DOM manipulation not handling in this web dev way, as there is no any index file. They use react native's itself's enviournement for DOM manipulatin.
=> So, those users don't need this ReactDOM file code, hecnce this is the reason why these both are written separatly as per need both filed user can use them according to need. Otherwise for app dev develvelopers there files becomes heavy without any solid reason.

=> Now we can use React, ReactDOM in same way that using when creating manually.
=> Now, we know clearly that this React is obj, CreateElement is fn in this obj, similarly ReactDOM & render.

<!-- Problem -->
=>ReactDOM.render(element,root);
=> This way of rendering is depricated now in react18 or above, only works in react17.
=> So, we have to use "createRoot", rather then this ReactDOM.render.
=> "createRoot" is function which is creating a other root container which is react's container, where our existing html root container will be inside in that React container.
=> So, will write:-
const root = document.getElementById('root');
const ReactRoot = ReactDOM.createRoot(root); 
=> Now will render;-
   ReactRoot.render(element);

=> Now, the power of rendering that root div is in react root div.

<!-- Why we have put our root div in this ReactRoot div ?? -->  

=> Let take real world problem example:

=> During React 17:
=> When we click on any button in netflix than DOM manipulation occurs and
all the comtet card will show there, but when we click on ther button then it not works bcoz of "ReactDOM.render(element,root)"; this code which is part of react 17,and that time this problems happens. Means user experience is totally disturbed. User have to wait for all the content appears when they click on a button, other button will not work when previous task not completed.

# This is due to js nature as we know js is synchoronus single threaded langauage.
=> Jab tk ek task na ho jaaye poora tb tk dusra nhi hoga, so issi problems ko solve krne k liye aaya apne pass "const ReactRoot = ReactDOM.createRoot(root);" yhe code jo ki React 18 ka part h.
=> Now React 18:
=> Ab react root element k pass power h ki wo chaiye jab root element jo h apna created usko apne hisab se chalaye.
=> Means, now if we click on a button then before getting all data we can click on other button also and that will work smoothly, as now that react root forces our root element to do run that task now which clicked now by user, stops that previous task and do that latest task.
=> Means phele root ka tha control aur iske acc. saara data phele aayega tbhi dusra kuch run hoga, isliye isse control hata kr Reactroot ko de diya.
=> Iss Reactroot k pass itni power h ab kisi task ko bich m rok skta h, chalega to abhi bhi ek hi task ek baari m but old task bich m hi ruk skta h ab.
=> Therefore we have written:- 
const Reactroot = ReactDOM.createRoot(root);
Reactroot.render(element);

<!-- CDN -->
=> Content Delivery Network which are just servers.
=> Phele kya hota tha ki let suppose hume koi yt video play krni h toh ab 
croroes of users h aur agar uss video ko ek hi server pr rkha jaayega yt ke, then hang ho jaayega yt toh, ek saath itne kese requests ko handle krega. toh phele same server ki bhaut saari copeis bna kr rkh dete the alag alag jgh world m taaki users requests ko equally distributed kr diya jaaye aur load kam aaye main original server pr. unn servers ki copy ko "mirror" server bhi bolte the. but ab original server ka task badh gya aur ki mera data sara mirror server pr hona chaiye aur yhe task manually krna pdta tha, so yha se apna janam hota h "CDN" ka.

=> CDN => "Content Delivery Network"
=> CDN bhi servers hi the jinki bhaut saari copeis poore world m idr udr rkh di, ab agar wo video ka content mere pass m jo cdn server h uske pass h to mil jaayega mujhe, oherwise wo jaayega original server k pass aur wha se utha lega aur user ko de dega, ab agar wo user yha koi user uss cdn server k pass wala agar aata h toh ab wo cdn server nhi jaayega wapis orginal se maange same video bcoz usne jab first time maanga tha tb usko whi save kr liya tha, ab wo direct jaldi fulfill kr dega users ki requests ko, so this is "CDN.

<!-- CDN - More Example -->

=> Zomato website pr jaao aur wha refresh kro toh data phele ajayega but images thodi dher baad load hogi, essa isliye h kyunki wo images cdn pr stored h, can check in network tab there will be cdn link with those images.
=> Jo apna static data hota h wo mostly cdn srvers pr hi stored rheta h kyunki wo chnage nhi hota baar baar like here images, yt videos, but dynamic data original server pr hi rheta h like comment, like etc. Isliye images card pr show late hoti h website pr.
=> Static data bhi main server bhej skta h but wo apna kaam kyu badhana chaayega isliye yhe kaam wo cdn se karwata h, original server ke pass bhi data to present rheta hi h static ka bhi.


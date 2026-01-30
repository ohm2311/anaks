(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[1436],{8304:function(e,t,a){"use strict";a.d(t,{P:function(){return MbPagination}});var n=a(2265),l=a(82342),i=a(62369),r=a(37730),o=a(43590);let s=i.iv`
  ${({theme:e})=>{var t;return null===(t=null==e?void 0:e.font)||void 0===t?void 0:t.tl}};
  font-weight: ${({theme:e})=>null==e?void 0:e.fontWeight};
  color: ${({theme:e})=>{var t;return null===(t=null==e?void 0:e.colors)||void 0===t?void 0:t.brandA}};

  ${({theme:e,active:t})=>{var a;return!!t&&i.iv`
      color: ${null===(a=null==e?void 0:e.colors)||void 0===a?void 0:a.actionA};
      font-weight: ${({theme:e})=>null==e?void 0:e.fontWeightBold};
    `}}
`,c=i.ZP.div`
  display: flex;
  align-items: center;
  justify-content: center;
`,d=i.ZP.div`
  ${({pagesToPrint:e})=>i.iv`
    max-width: calc(${48}px * ${e.default});

    @media ${r.tq} {
      max-width: calc(${48}px * ${e.mobile});
    }
  `}

  overflow: hidden;
`,u=i.ZP.span`
  flex-shrink: 0;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: ${48}px;
  height: ${48}px;

  ${({theme:e})=>{var t;return null===(t=null==e?void 0:e.font)||void 0===t?void 0:t.tm}};
  font-weight: ${({theme:e})=>null==e?void 0:e.fontWeightBold} !important;
  color: ${({theme:e})=>{var t;return null===(t=null==e?void 0:e.colors)||void 0===t?void 0:t.brandE}};

  ${({onClick:e,active:t})=>!!e&&!t&&i.iv`
      cursor: pointer;
    `}

  ${({theme:e,active:t})=>{var a;return!!t&&i.iv`
      color: ${null===(a=null==e?void 0:e.colors)||void 0===a?void 0:a.brandB};
    `}}


  ${({theme:e})=>(null==e?void 0:e.name)===r.Xe&&s};
`,g=i.ZP.div`
  display: inline-flex;
  justify-content: center;
  align-items: center;

  width: ${48}px;
  height: ${48}px;
`,m=i.ZP.div`
  display: flex;

  ${({leftDistance:e})=>i.iv`
    transform: translateX(${e.default}px);

    @media ${r.tq} {
      transform: translateX(${e.mobile}px);
    }
  `}

  transition: transform ease 0.2s;
`,showPreNumber=(e,t)=>({default:t>=3&&e>=6,mobile:t>=2&&e>=5}),showPostNumber=(e,t)=>({default:t<e-3&&e>=6,mobile:t<e-3&&e>=5}),getDefaultLeftDistance=(e,t)=>t>=3&&t<e-3?-48*(t-1):t>=e-3&&e>5?-48*(e-3-1):0,getMobileLeftDistance=(e,t)=>t>=2&&t<e-2?-48*t:t>=e-2&&e>4?-48*(e-3):0,v={showPreNumber,showPostNumber,getPagesToPrint:(e,t)=>{let a=showPreNumber(e,t),n=showPostNumber(e,t);return{default:5-Number(a.default)-Number(n.default),mobile:4-Number(a.mobile)-Number(n.mobile)}},getLeftDistance:(e,t)=>({default:getDefaultLeftDistance(e,t),mobile:getMobileLeftDistance(e,t)}),isFirstPage:e=>0===e,isLastPage:(e,t)=>e===t-1,getPrevPage:e=>e-1,getNextPage:e=>e+1},BasicPagination=({pages:e,activePageIndex:t,onPageChange:a,onPrevClick:i,onNextClick:r})=>{let s=v.showPreNumber(e,t),p=v.showPostNumber(e,t),f=v.getPagesToPrint(e,t),b=v.getLeftDistance(e,t),h=v.isFirstPage(t),P=v.isLastPage(t,e);return n.createElement(c,null,n.createElement(g,null,n.createElement(l.J,{name:"AngleLeft",size:"l",disabled:h,onClick:()=>{a(t-1),i&&i()}})),n.createElement(o.p,{mobile:s.mobile,tablet:s.default,desktop:s.default,largeDesktop:s.default},n.createElement(u,{"data-testid":"first-page",onClick:()=>a(0)},"1...")),n.createElement(d,{pagesToPrint:f},n.createElement(m,{leftDistance:b},[...Array(e).keys()].map(e=>{let l=e===t;return n.createElement(u,{key:e,active:l,onClick:()=>!l&&a(e),"data-testid":`page-${e+1}`},e+1)}))),n.createElement(o.p,{mobile:p.mobile,tablet:p.default,desktop:p.default,largeDesktop:p.default},n.createElement(u,{"data-testid":"last-page",onClick:()=>a(e-1)},`...${e}`)),n.createElement(g,null,n.createElement(l.J,{name:"AngleRight",size:"l",disabled:P,onClick:()=>{a(t+1),r&&r()}})))},LinkPagination=({links:e,activePageIndex:t,customLink:a,onPageChange:i,onPrevClick:r,onNextClick:s})=>{let p=e.length,f=v.showPreNumber(p,t),b=v.showPostNumber(p,t),h=v.getPagesToPrint(p,t),P=v.getLeftDistance(p,t),x=v.getPrevPage(t),y=v.getNextPage(t),E=v.isFirstPage(t),C=v.isLastPage(t,p),handlePageChange=e=>{i&&i(e)};return n.createElement(c,null,n.createElement(g,Object.assign({},!E&&{as:a,href:e[x]},{eventKey:"prevPage",onClick:r}),n.createElement(l.J,{name:"AngleLeft",size:"l",disabled:E,color:"brandB"})),n.createElement(o.p,{mobile:f.mobile,tablet:f.default,desktop:f.default,largeDesktop:f.default},n.createElement(u,{"data-testid":"first-page",active:E,as:a,href:e[0],pageNumber:1,onClick:()=>handlePageChange(1)},"1...")),n.createElement(d,{pagesToPrint:h},n.createElement(m,{leftDistance:P},e.map((e,l)=>{let i=l===t;return n.createElement(u,Object.assign({key:l,active:i,"data-testid":`page-${l+1}`,pageNumber:l+1},!i&&{as:a,href:e},{onClick:()=>handlePageChange(l+1)}),l+1)}))),n.createElement(o.p,{mobile:b.mobile,tablet:b.default,desktop:b.default,largeDesktop:b.default},n.createElement(u,{"data-testid":"last-page",active:C,as:a,href:e[p-1],pageNumber:p,onClick:()=>handlePageChange(p)},`...${p}`)),n.createElement(g,Object.assign({},!C&&{as:a,href:e[y]},{eventKey:"nextPage",onClick:s}),n.createElement(l.J,{name:"AngleRight",size:"l",disabled:C,color:"brandB"})))},MbPagination=e=>"links"in e?n.createElement(LinkPagination,Object.assign({},e)):n.createElement(BasicPagination,Object.assign({},e))},48943:function(e,t,a){Promise.resolve().then(a.bind(a,77196)),Promise.resolve().then(a.bind(a,47179)),Promise.resolve().then(a.bind(a,27713))},27713:function(e,t,a){"use strict";a.r(t),a.d(t,{FaqsCategory:function(){return FaqsCategory}});var n=a(57437),l=a(3777),i=a(47610),r=a(60230),o=a(62369),s=a(22384),c=a(15345),d=a(54066);function _templateObject(){let e=(0,r._)(["\n  display: grid;\n  gap: ",";\n\n  margin-top: ",";\n  margin-bottom: ",";\n\n  @media "," {\n    grid-template-columns: "," 1fr;\n  }\n\n  @media "," {\n    margin-top: ",";\n    margin-bottom: ",";\n  }\n"]);return _templateObject=function(){return e},e}function _templateObject1(){let e=(0,r._)(["\n  margin-bottom: ",";\n"]);return _templateObject1=function(){return e},e}function _templateObject2(){let e=(0,r._)(["\n  margin-top: ",";\n\n  text-align: center;\n"]);return _templateObject2=function(){return e},e}let u=(0,o.ZP)(s.W).withConfig({componentId:"sc-b61e15d3-0"})(_templateObject(),e=>{var t;let{theme:a}=e;return null==a?void 0:null===(t=a.spaces)||void 0===t?void 0:t.l},e=>{var t;let{theme:a}=e;return null==a?void 0:null===(t=a.spaces)||void 0===t?void 0:t.xxl},e=>{var t;let{theme:a}=e;return null==a?void 0:null===(t=a.spaces)||void 0===t?void 0:t.xxl},d.nI,"276px",d.rE,e=>{var t;let{theme:a}=e;return null==a?void 0:null===(t=a.spaces)||void 0===t?void 0:t.m},e=>{var t;let{theme:a}=e;return null==a?void 0:null===(t=a.spaces)||void 0===t?void 0:t.m}),g=(0,o.ZP)(c.x).withConfig({componentId:"sc-b61e15d3-1"})(_templateObject1(),e=>{var t;let{theme:a}=e;return null==a?void 0:null===(t=a.spaces)||void 0===t?void 0:t.l}),m=o.ZP.div.withConfig({componentId:"sc-b61e15d3-2"})(_templateObject2(),e=>{var t;let{theme:a}=e;return null==a?void 0:null===(t=a.spaces)||void 0===t?void 0:t.l});var v=a(61240),p=a(89342),f=a(30830),b=a(21597),h=a(2265);let useFaqsCategoryAnalytics=e=>{(0,h.useEffect)(()=>{b.I.pageViewEvent({pageName:e,sectionFamily:"global",sectionCategory:"public",sectionName:"public",interactionType:"page",serviceType:"serviceInformation",pageType:"services"})},[])};var P=a(60951);let useCategoryPagination=(e,t)=>{let a=t.faqs.contents.filter(t=>{let{categorySlug:a}=t;return a===e.slug}),[n,l]=(0,h.useState)(0),[i,r]=(0,h.useState)(P.d.getActivePageFaqs(a,n));(0,h.useEffect)(()=>{r(P.d.getActivePageFaqs(a,n))},[n]);let o=a.length,s=P.d.getNumberOfPages(o);return{activePage:n,activePageFaqs:i,numberOfPages:s,hasPagination:s>1,onPageChange:l}};var x=a(32909);let FaqsCategory=e=>{let{content:t,parentCategory:a,category:r,pageName:o}=e;useFaqsCategoryAnalytics(o);let{onSuggestionSelect:s,onSearch:c}=(0,f._)(t),{activePage:d,activePageFaqs:b,numberOfPages:h,hasPagination:P,onPageChange:y}=useCategoryPagination(r,t),{productHeader:E,accordion:C,linkList:$,contactHelp:k}=(e=>{let{content:t,parentCategory:a,category:n,activePageFaqs:l}=e,{faqs:i,contact:r,shared:o}=t,s={size:"S",title:i.header.title,breadcrumbs:[{text:o.breadcrumbs.home.text,url:o.breadcrumbs.home.url},{text:i.header.title,url:i.url},{text:n.title,url:""}],searchData:{placeholder:i.search.placeholder,suggestions:i.contents.map((e,t)=>({id:t,title:e.title})),emptyMessage:i.search.emptyResults}},c={items:i.categories,activeParentCategory:a,activeCategory:n},d={title:a.title,items:l.filter(e=>e.categorySlug===n.slug).map(e=>({title:e.title,href:e.url})),showMoreItemsText:i.global.showMoreItemsText,hideItemsText:i.global.hideItemsText},u={title:r.title,description:r.description,items:r.contents};return{productHeader:s,accordion:c,linkList:d,contactHelp:u}})({content:t,parentCategory:a,category:r,activePageFaqs:b});return(0,n.jsxs)("main",{children:[(0,n.jsx)(l.c,{pageName:o,...E,searchData:{...E.searchData,onSuggestionSelect:s,onSearch:c}}),(0,n.jsxs)(u,{children:[(0,n.jsx)(i.U,{...C,pageName:o}),(0,n.jsxs)("div",{children:[(0,n.jsx)(g,{children:C.activeCategory.title}),(0,n.jsx)(v.M,{...$,pageName:o}),P&&(0,n.jsx)(m,{children:(0,n.jsx)(x.t,{pageName:o,pages:h,activePage:d,onChange:y})})]})]}),(0,n.jsx)(p.D,{...k,pageName:o})]})}}},function(e){e.O(0,[312,1143,2217,2252,8154,3821,2402,2971,2472,1744],function(){return e(e.s=48943)}),_N_E=e.O()}]);
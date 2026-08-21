import {
  NG_VALUE_ACCESSOR
} from "./chunk-HDG3Q5UJ.js";
import {
  CommonModule,
  NgClass,
  NgTemplateOutlet
} from "./chunk-HZMW3KOA.js";
import "./chunk-RKYJZ73I.js";
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  Injectable,
  Input,
  NgModule,
  Output,
  effect,
  forwardRef,
  input,
  output,
  setClassMetadata,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-UHGSIV4P.js";
import "./chunk-RSS3ODKE.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-GOMI4DH3.js";

// node_modules/ngx-bootstrap/pagination/fesm2022/ngx-bootstrap-pagination.mjs
var _c0 = (a0, a1) => ({
  "pull-left": a0,
  "float-left": a1
});
var _c1 = (a0, a1) => ({
  "pull-right": a0,
  "float-right": a1
});
var _c2 = (a0, a1) => ({
  disabled: a0,
  currentPage: a1
});
var _c3 = (a0, a1, a2) => ({
  disabled: a0,
  $implicit: a1,
  currentPage: a2
});
function PaginationComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "li", 11)(1, "a", 12);
    ɵɵlistener("click", function PaginationComponent_Conditional_1_Template_a_click_1_listener($event) {
      ɵɵrestoreView(_r1);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.selectPage(1, $event));
    });
    ɵɵelementContainer(2, 13);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    const defaultFirstTemplate_r3 = ɵɵreference(14);
    ɵɵclassProp("disabled", ctx_r1.noPrevious() || ctx_r1.disabled());
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", ctx_r1.customFirstTemplate() || defaultFirstTemplate_r3)("ngTemplateOutletContext", ɵɵpureFunction2(4, _c2, ctx_r1.noPrevious() || ctx_r1.disabled(), ctx_r1.page));
  }
}
function PaginationComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "li", 14)(1, "a", 12);
    ɵɵlistener("click", function PaginationComponent_Conditional_2_Template_a_click_1_listener($event) {
      ɵɵrestoreView(_r4);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.selectPage(ctx_r1.page - 1, $event));
    });
    ɵɵelementContainer(2, 13);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    const defaultPreviousTemplate_r5 = ɵɵreference(12);
    ɵɵclassProp("disabled", ctx_r1.noPrevious() || ctx_r1.disabled());
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", ctx_r1.customPreviousTemplate() || defaultPreviousTemplate_r5)("ngTemplateOutletContext", ɵɵpureFunction2(4, _c2, ctx_r1.noPrevious() || ctx_r1.disabled(), ctx_r1.page));
  }
}
function PaginationComponent_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "li", 15)(1, "a", 12);
    ɵɵlistener("click", function PaginationComponent_For_4_Template_a_click_1_listener($event) {
      const pg_r7 = ɵɵrestoreView(_r6).$implicit;
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.selectPage(pg_r7.number, $event));
    });
    ɵɵelementContainer(2, 13);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const pg_r7 = ctx.$implicit;
    const ctx_r1 = ɵɵnextContext();
    const defaultPageTemplate_r8 = ɵɵreference(8);
    ɵɵclassProp("active", pg_r7.active)("disabled", ctx_r1.disabled() && !pg_r7.active);
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", ctx_r1.customPageTemplate() || defaultPageTemplate_r8)("ngTemplateOutletContext", ɵɵpureFunction3(6, _c3, ctx_r1.disabled(), pg_r7, ctx_r1.page));
  }
}
function PaginationComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "li", 16)(1, "a", 12);
    ɵɵlistener("click", function PaginationComponent_Conditional_5_Template_a_click_1_listener($event) {
      ɵɵrestoreView(_r9);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.selectPage(ctx_r1.page + 1, $event));
    });
    ɵɵelementContainer(2, 13);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    const defaultNextTemplate_r10 = ɵɵreference(10);
    ɵɵclassProp("disabled", ctx_r1.noNext() || ctx_r1.disabled());
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", ctx_r1.customNextTemplate() || defaultNextTemplate_r10)("ngTemplateOutletContext", ɵɵpureFunction2(4, _c2, ctx_r1.noNext() || ctx_r1.disabled(), ctx_r1.page));
  }
}
function PaginationComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "li", 17)(1, "a", 12);
    ɵɵlistener("click", function PaginationComponent_Conditional_6_Template_a_click_1_listener($event) {
      ɵɵrestoreView(_r11);
      const ctx_r1 = ɵɵnextContext();
      return ɵɵresetView(ctx_r1.selectPage(ctx_r1.totalPages, $event));
    });
    ɵɵelementContainer(2, 13);
    ɵɵelementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    const defaultLastTemplate_r12 = ɵɵreference(16);
    ɵɵclassProp("disabled", ctx_r1.noNext() || ctx_r1.disabled());
    ɵɵadvance(2);
    ɵɵproperty("ngTemplateOutlet", ctx_r1.customLastTemplate() || defaultLastTemplate_r12)("ngTemplateOutletContext", ɵɵpureFunction2(4, _c2, ctx_r1.noNext() || ctx_r1.disabled(), ctx_r1.page));
  }
}
function PaginationComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtext(0);
  }
  if (rf & 2) {
    const page_r13 = ctx.$implicit;
    ɵɵtextInterpolate(page_r13.text);
  }
}
function PaginationComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtext(0);
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵtextInterpolate(ctx_r1.getText("next"));
  }
}
function PaginationComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtext(0);
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵtextInterpolate(ctx_r1.getText("previous"));
  }
}
function PaginationComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtext(0);
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵtextInterpolate(ctx_r1.getText("first"));
  }
}
function PaginationComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵtext(0);
  }
  if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵtextInterpolate(ctx_r1.getText("last"));
  }
}
var PaginationConfig = class _PaginationConfig {
  constructor() {
    this.main = {
      itemsPerPage: 10,
      boundaryLinks: false,
      directionLinks: true,
      firstText: "First",
      previousText: "Previous",
      nextText: "Next",
      lastText: "Last",
      pageBtnClass: "",
      rotate: true
    };
    this.pager = {
      itemsPerPage: 15,
      previousText: "« Previous",
      nextText: "Next »",
      pageBtnClass: "",
      align: true
    };
  }
  static {
    this.ɵfac = function PaginationConfig_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaginationConfig)();
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _PaginationConfig,
      factory: _PaginationConfig.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaginationConfig, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var PAGER_CONTROL_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => PagerComponent),
  multi: true
};
var PagerComponent = class _PagerComponent {
  constructor(elementRef, paginationConfig, changeDetection) {
    this.elementRef = elementRef;
    this.changeDetection = changeDetection;
    this.align = input(false, ...ngDevMode ? [{
      debugName: "align"
    }] : []);
    this.maxSize = input(...ngDevMode ? [void 0, {
      debugName: "maxSize"
    }] : []);
    this.boundaryLinks = input(false, ...ngDevMode ? [{
      debugName: "boundaryLinks"
    }] : []);
    this.directionLinks = input(true, ...ngDevMode ? [{
      debugName: "directionLinks"
    }] : []);
    this.firstText = input("First", ...ngDevMode ? [{
      debugName: "firstText"
    }] : []);
    this.previousText = input("« Previous", ...ngDevMode ? [{
      debugName: "previousText"
    }] : []);
    this.nextText = input("Next »", ...ngDevMode ? [{
      debugName: "nextText"
    }] : []);
    this.lastText = input("Last", ...ngDevMode ? [{
      debugName: "lastText"
    }] : []);
    this.rotate = input(true, ...ngDevMode ? [{
      debugName: "rotate"
    }] : []);
    this.pageBtnClass = input("", ...ngDevMode ? [{
      debugName: "pageBtnClass"
    }] : []);
    this.disabled = input(false, ...ngDevMode ? [{
      debugName: "disabled"
    }] : []);
    this.itemsPerPageInput = input(15, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "itemsPerPageInput"
    } : {}), {
      alias: "itemsPerPage"
    }));
    this.totalItemsInput = input(0, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "totalItemsInput"
    } : {}), {
      alias: "totalItems"
    }));
    this.numPages = output();
    this.pageChanged = output();
    this.onChange = Function.prototype;
    this.onTouched = Function.prototype;
    this.classMap = "";
    this.inited = false;
    this._itemsPerPage = 15;
    this._totalItems = 0;
    this._totalPages = 0;
    this._page = 1;
    this._maxSize = 0;
    this._rotate = true;
    this._boundaryLinks = false;
    this._directionLinks = true;
    this._pageBtnClass = "";
    this.elementRef = elementRef;
    if (!this.config) {
      this.configureOptions(Object.assign({}, paginationConfig.main, paginationConfig.pager));
    }
    effect(() => {
      this._itemsPerPage = this.itemsPerPageInput();
      this.totalPages = this.calculateTotalPages();
    });
    effect(() => {
      this._totalItems = this.totalItemsInput();
      this.totalPages = this.calculateTotalPages();
    });
  }
  get itemsPerPage() {
    return this._itemsPerPage;
  }
  get totalItems() {
    return this._totalItems;
  }
  get totalPages() {
    return this._totalPages;
  }
  set totalPages(v) {
    this._totalPages = v;
    this.numPages.emit(v);
    if (this.inited) {
      this.selectPage(this.page);
    }
  }
  get page() {
    return this._page;
  }
  set page(value) {
    const _previous = this._page;
    this._page = value > this.totalPages ? this.totalPages : value || 1;
    this.changeDetection.markForCheck();
    if (_previous === this._page || typeof _previous === "undefined") {
      return;
    }
    this.pageChanged.emit({
      page: this._page,
      itemsPerPage: this.itemsPerPage
    });
  }
  configureOptions(config) {
    this.config = Object.assign({}, config);
  }
  ngOnInit() {
    if (typeof window !== "undefined") {
      this.classMap = this.elementRef.nativeElement.getAttribute("class") || "";
    }
    const maxSizeVal = this.maxSize();
    this._maxSize = typeof maxSizeVal === "undefined" ? this.config?.maxSize || 0 : maxSizeVal;
    const rotateVal = this.rotate();
    this._rotate = typeof rotateVal === "undefined" ? !!this.config?.rotate : rotateVal;
    const boundaryLinksVal = this.boundaryLinks();
    this._boundaryLinks = typeof boundaryLinksVal === "undefined" ? !!this.config?.boundaryLinks : boundaryLinksVal;
    const directionLinksVal = this.directionLinks();
    this._directionLinks = typeof directionLinksVal === "undefined" ? !!this.config?.directionLinks : directionLinksVal;
    const pageBtnClassVal = this.pageBtnClass();
    this._pageBtnClass = typeof pageBtnClassVal === "undefined" ? this.config?.pageBtnClass || "" : pageBtnClassVal;
    if (typeof this.itemsPerPage === "undefined") {
      this._itemsPerPage = this.config?.itemsPerPage || 0;
    }
    this.totalPages = this.calculateTotalPages();
    this.pages = this.getPages(this.page, this.totalPages);
    this.inited = true;
  }
  writeValue(value) {
    this.page = value;
    this.pages = this.getPages(this.page, this.totalPages);
  }
  getText(key) {
    const inputVal = this[`${key}Text`]?.();
    return inputVal || this.config[`${key}Text`];
  }
  noPrevious() {
    return this.page === 1;
  }
  noNext() {
    return this.page === this.totalPages;
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  selectPage(page, event) {
    if (event) {
      event.preventDefault();
    }
    if (!this.disabled()) {
      if (event && event.target) {
        const target = event.target;
        target.blur();
      }
      this.writeValue(page);
      this.onChange(this.page);
    }
  }
  // Create page object used in template
  makePage(num, text, active) {
    return {
      text,
      number: num,
      active
    };
  }
  getPages(currentPage, totalPages) {
    const pages = [];
    const maxSize = this._maxSize;
    const rotate = this._rotate;
    let startPage = 1;
    let endPage = totalPages;
    const isMaxSized = typeof maxSize !== "undefined" && maxSize < totalPages;
    if (isMaxSized && maxSize) {
      if (rotate) {
        startPage = Math.max(currentPage - Math.floor(maxSize / 2), 1);
        endPage = startPage + maxSize - 1;
        if (endPage > totalPages) {
          endPage = totalPages;
          startPage = endPage - maxSize + 1;
        }
      } else {
        startPage = (Math.ceil(currentPage / maxSize) - 1) * maxSize + 1;
        endPage = Math.min(startPage + maxSize - 1, totalPages);
      }
    }
    for (let num = startPage; num <= endPage; num++) {
      const page = this.makePage(num, num.toString(), num === currentPage);
      pages.push(page);
    }
    if (isMaxSized && !rotate) {
      if (startPage > 1) {
        const previousPageSet = this.makePage(startPage - 1, "...", false);
        pages.unshift(previousPageSet);
      }
      if (endPage < totalPages) {
        const nextPageSet = this.makePage(endPage + 1, "...", false);
        pages.push(nextPageSet);
      }
    }
    return pages;
  }
  // base class
  calculateTotalPages() {
    const totalPages = this.itemsPerPage < 1 ? 1 : Math.ceil(this.totalItems / this.itemsPerPage);
    return Math.max(totalPages || 0, 1);
  }
  static {
    this.ɵfac = function PagerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PagerComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(PaginationConfig), ɵɵdirectiveInject(ChangeDetectorRef));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _PagerComponent,
      selectors: [["pager"]],
      inputs: {
        align: [1, "align"],
        maxSize: [1, "maxSize"],
        boundaryLinks: [1, "boundaryLinks"],
        directionLinks: [1, "directionLinks"],
        firstText: [1, "firstText"],
        previousText: [1, "previousText"],
        nextText: [1, "nextText"],
        lastText: [1, "lastText"],
        rotate: [1, "rotate"],
        pageBtnClass: [1, "pageBtnClass"],
        disabled: [1, "disabled"],
        itemsPerPageInput: [1, "itemsPerPage", "itemsPerPageInput"],
        totalItemsInput: [1, "totalItems", "totalItemsInput"]
      },
      outputs: {
        numPages: "numPages",
        pageChanged: "pageChanged"
      },
      features: [ɵɵProvidersFeature([PAGER_CONTROL_VALUE_ACCESSOR])],
      decls: 7,
      vars: 22,
      consts: [[1, "pager"], [3, "ngClass"], ["href", "", 3, "click"]],
      template: function PagerComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelementStart(0, "ul", 0)(1, "li", 1)(2, "a", 2);
          ɵɵlistener("click", function PagerComponent_Template_a_click_2_listener($event) {
            return ctx.selectPage(ctx.page - 1, $event);
          });
          ɵɵtext(3);
          ɵɵelementEnd()();
          ɵɵelementStart(4, "li", 1)(5, "a", 2);
          ɵɵlistener("click", function PagerComponent_Template_a_click_5_listener($event) {
            return ctx.selectPage(ctx.page + 1, $event);
          });
          ɵɵtext(6);
          ɵɵelementEnd()()();
        }
        if (rf & 2) {
          ɵɵadvance();
          ɵɵclassMap(ctx._pageBtnClass);
          ɵɵclassProp("disabled", ctx.noPrevious())("previous", ctx.align());
          ɵɵproperty("ngClass", ɵɵpureFunction2(16, _c0, ctx.align(), ctx.align()));
          ɵɵadvance(2);
          ɵɵtextInterpolate(ctx.getText("previous"));
          ɵɵadvance();
          ɵɵclassMap(ctx._pageBtnClass);
          ɵɵclassProp("disabled", ctx.noNext())("next", ctx.align());
          ɵɵproperty("ngClass", ɵɵpureFunction2(19, _c1, ctx.align(), ctx.align()));
          ɵɵadvance(2);
          ɵɵtextInterpolate(ctx.getText("next"));
        }
      },
      dependencies: [NgClass],
      encapsulation: 2,
      changeDetection: 1
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PagerComponent, [{
    type: Component,
    args: [{
      selector: "pager",
      providers: [PAGER_CONTROL_VALUE_ACCESSOR],
      standalone: true,
      imports: [NgClass],
      template: `<ul class="pager">
  <li [class.disabled]="noPrevious()" [class.previous]="align()"
      [ngClass]="{'pull-left': align(), 'float-left': align()}"
      class="{{ _pageBtnClass }}">
    <a href (click)="selectPage(page - 1, $event)">{{ getText('previous') }}</a>
  </li>
  <li [class.disabled]="noNext()" [class.next]="align()"
      [ngClass]="{'pull-right': align(), 'float-right': align()}"
      class="{{ _pageBtnClass }}">
    <a href (click)="selectPage(page + 1, $event)">{{ getText('next') }}</a>
  </li>
</ul>
`
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: PaginationConfig
  }, {
    type: ChangeDetectorRef
  }], {
    align: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "align",
        required: false
      }]
    }],
    maxSize: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "maxSize",
        required: false
      }]
    }],
    boundaryLinks: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "boundaryLinks",
        required: false
      }]
    }],
    directionLinks: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "directionLinks",
        required: false
      }]
    }],
    firstText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "firstText",
        required: false
      }]
    }],
    previousText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "previousText",
        required: false
      }]
    }],
    nextText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "nextText",
        required: false
      }]
    }],
    lastText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "lastText",
        required: false
      }]
    }],
    rotate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rotate",
        required: false
      }]
    }],
    pageBtnClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pageBtnClass",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    itemsPerPageInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "itemsPerPage",
        required: false
      }]
    }],
    totalItemsInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "totalItems",
        required: false
      }]
    }],
    numPages: [{
      type: Output,
      args: ["numPages"]
    }],
    pageChanged: [{
      type: Output,
      args: ["pageChanged"]
    }]
  });
})();
var PAGINATION_CONTROL_VALUE_ACCESSOR = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => PaginationComponent),
  multi: true
};
var PaginationComponent = class _PaginationComponent {
  constructor(elementRef, paginationConfig, changeDetection) {
    this.elementRef = elementRef;
    this.changeDetection = changeDetection;
    this.align = input(true, ...ngDevMode ? [{
      debugName: "align"
    }] : []);
    this.maxSize = input(...ngDevMode ? [void 0, {
      debugName: "maxSize"
    }] : []);
    this.boundaryLinks = input(false, ...ngDevMode ? [{
      debugName: "boundaryLinks"
    }] : []);
    this.directionLinks = input(true, ...ngDevMode ? [{
      debugName: "directionLinks"
    }] : []);
    this.firstText = input(...ngDevMode ? [void 0, {
      debugName: "firstText"
    }] : []);
    this.previousText = input(...ngDevMode ? [void 0, {
      debugName: "previousText"
    }] : []);
    this.nextText = input(...ngDevMode ? [void 0, {
      debugName: "nextText"
    }] : []);
    this.lastText = input(...ngDevMode ? [void 0, {
      debugName: "lastText"
    }] : []);
    this.rotate = input(true, ...ngDevMode ? [{
      debugName: "rotate"
    }] : []);
    this.pageBtnClass = input("", ...ngDevMode ? [{
      debugName: "pageBtnClass"
    }] : []);
    this.disabled = input(false, ...ngDevMode ? [{
      debugName: "disabled"
    }] : []);
    this.customPageTemplate = input(...ngDevMode ? [void 0, {
      debugName: "customPageTemplate"
    }] : []);
    this.customNextTemplate = input(...ngDevMode ? [void 0, {
      debugName: "customNextTemplate"
    }] : []);
    this.customPreviousTemplate = input(...ngDevMode ? [void 0, {
      debugName: "customPreviousTemplate"
    }] : []);
    this.customFirstTemplate = input(...ngDevMode ? [void 0, {
      debugName: "customFirstTemplate"
    }] : []);
    this.customLastTemplate = input(...ngDevMode ? [void 0, {
      debugName: "customLastTemplate"
    }] : []);
    this.itemsPerPageInput = input(10, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "itemsPerPageInput"
    } : {}), {
      alias: "itemsPerPage"
    }));
    this.totalItemsInput = input(0, __spreadProps(__spreadValues({}, ngDevMode ? {
      debugName: "totalItemsInput"
    } : {}), {
      alias: "totalItems"
    }));
    this.numPages = output();
    this.pageChanged = output();
    this.onChange = Function.prototype;
    this.onTouched = Function.prototype;
    this.classMap = "";
    this.inited = false;
    this._itemsPerPage = 10;
    this._totalItems = 0;
    this._totalPages = 0;
    this._page = 1;
    this._maxSize = 0;
    this._rotate = true;
    this._boundaryLinks = false;
    this._directionLinks = true;
    this._pageBtnClass = "";
    this.elementRef = elementRef;
    if (!this.config) {
      this.configureOptions(paginationConfig.main);
    }
    effect(() => {
      this._itemsPerPage = this.itemsPerPageInput();
      this.totalPages = this.calculateTotalPages();
    });
    effect(() => {
      this._totalItems = this.totalItemsInput();
      this.totalPages = this.calculateTotalPages();
    });
    effect(() => {
      const rotateVal = this.rotate();
      const maxSizeVal = this.maxSize();
      this._rotate = typeof rotateVal === "undefined" ? !!this.config?.rotate : rotateVal;
      this._maxSize = typeof maxSizeVal === "undefined" ? this.config?.maxSize || 0 : maxSizeVal;
      if (this.inited) {
        this.pages = this.getPages(this.page, this.totalPages);
        this.changeDetection.markForCheck();
      }
    });
  }
  get itemsPerPage() {
    return this._itemsPerPage;
  }
  get totalItems() {
    return this._totalItems;
  }
  get totalPages() {
    return this._totalPages;
  }
  set totalPages(v) {
    this._totalPages = v;
    this.numPages.emit(v);
    if (this.inited) {
      this.selectPage(this.page);
    }
  }
  get page() {
    return this._page;
  }
  set page(value) {
    const _previous = this._page;
    this._page = value > this.totalPages ? this.totalPages : value || 1;
    this.changeDetection.markForCheck();
    if (_previous === this._page || typeof _previous === "undefined") {
      return;
    }
    this.pageChanged.emit({
      page: this._page,
      itemsPerPage: this.itemsPerPage
    });
  }
  configureOptions(config) {
    this.config = Object.assign({}, config);
  }
  ngOnInit() {
    if (typeof window !== "undefined") {
      this.classMap = this.elementRef.nativeElement.getAttribute("class") || "";
    }
    const maxSizeVal = this.maxSize();
    const _maxSize = typeof maxSizeVal === "undefined" ? this.config?.maxSize || 0 : maxSizeVal;
    const rotateVal = this.rotate();
    const _rotate = typeof rotateVal === "undefined" ? !!this.config?.rotate : rotateVal;
    const boundaryLinksVal = this.boundaryLinks();
    const _boundaryLinks = typeof boundaryLinksVal === "undefined" ? !!this.config?.boundaryLinks : boundaryLinksVal;
    const directionLinksVal = this.directionLinks();
    const _directionLinks = typeof directionLinksVal === "undefined" ? !!this.config?.directionLinks : directionLinksVal;
    const pageBtnClassVal = this.pageBtnClass();
    const _pageBtnClass = typeof pageBtnClassVal === "undefined" ? this.config?.pageBtnClass || "" : pageBtnClassVal;
    this._maxSize = _maxSize;
    this._rotate = _rotate;
    this._boundaryLinks = _boundaryLinks;
    this._directionLinks = _directionLinks;
    this._pageBtnClass = _pageBtnClass;
    if (typeof this.itemsPerPage === "undefined") {
      this._itemsPerPage = this.config?.itemsPerPage || 0;
    }
    this.totalPages = this.calculateTotalPages();
    this.pages = this.getPages(this.page, this.totalPages);
    this.inited = true;
  }
  writeValue(value) {
    this.page = value;
    this.pages = this.getPages(this.page, this.totalPages);
  }
  getText(key) {
    const inputVal = this[`${key}Text`]?.();
    return inputVal || this.config[`${key}Text`];
  }
  noPrevious() {
    return this.page === 1;
  }
  noNext() {
    return this.page === this.totalPages;
  }
  registerOnChange(fn) {
    this.onChange = fn;
  }
  registerOnTouched(fn) {
    this.onTouched = fn;
  }
  selectPage(page, event) {
    if (event) {
      event.preventDefault();
    }
    if (!this.disabled()) {
      if (event && event.target) {
        const target = event.target;
        target.blur();
      }
      this.writeValue(page);
      this.onChange(this.page);
    }
  }
  // Create page object used in template
  makePage(num, text, active) {
    return {
      text,
      number: num,
      active
    };
  }
  getPages(currentPage, totalPages) {
    const pages = [];
    const maxSize = this._maxSize;
    const rotate = this._rotate;
    let startPage = 1;
    let endPage = totalPages;
    const isMaxSized = typeof maxSize !== "undefined" && maxSize < totalPages;
    if (isMaxSized && maxSize) {
      if (rotate) {
        startPage = Math.max(currentPage - Math.floor(maxSize / 2), 1);
        endPage = startPage + maxSize - 1;
        if (endPage > totalPages) {
          endPage = totalPages;
          startPage = endPage - maxSize + 1;
        }
      } else {
        startPage = (Math.ceil(currentPage / maxSize) - 1) * maxSize + 1;
        endPage = Math.min(startPage + maxSize - 1, totalPages);
      }
    }
    for (let num = startPage; num <= endPage; num++) {
      const page = this.makePage(num, num.toString(), num === currentPage);
      pages.push(page);
    }
    if (isMaxSized && !rotate) {
      if (startPage > 1) {
        const previousPageSet = this.makePage(startPage - 1, "...", false);
        pages.unshift(previousPageSet);
      }
      if (endPage < totalPages) {
        const nextPageSet = this.makePage(endPage + 1, "...", false);
        pages.push(nextPageSet);
      }
    }
    return pages;
  }
  // base class
  calculateTotalPages() {
    const totalPages = this.itemsPerPage < 1 ? 1 : Math.ceil(this.totalItems / this.itemsPerPage);
    return Math.max(totalPages || 0, 1);
  }
  static {
    this.ɵfac = function PaginationComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaginationComponent)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(PaginationConfig), ɵɵdirectiveInject(ChangeDetectorRef));
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _PaginationComponent,
      selectors: [["pagination"]],
      inputs: {
        align: [1, "align"],
        maxSize: [1, "maxSize"],
        boundaryLinks: [1, "boundaryLinks"],
        directionLinks: [1, "directionLinks"],
        firstText: [1, "firstText"],
        previousText: [1, "previousText"],
        nextText: [1, "nextText"],
        lastText: [1, "lastText"],
        rotate: [1, "rotate"],
        pageBtnClass: [1, "pageBtnClass"],
        disabled: [1, "disabled"],
        customPageTemplate: [1, "customPageTemplate"],
        customNextTemplate: [1, "customNextTemplate"],
        customPreviousTemplate: [1, "customPreviousTemplate"],
        customFirstTemplate: [1, "customFirstTemplate"],
        customLastTemplate: [1, "customLastTemplate"],
        itemsPerPageInput: [1, "itemsPerPage", "itemsPerPageInput"],
        totalItemsInput: [1, "totalItems", "totalItemsInput"]
      },
      outputs: {
        numPages: "numPages",
        pageChanged: "pageChanged"
      },
      features: [ɵɵProvidersFeature([PAGINATION_CONTROL_VALUE_ACCESSOR])],
      decls: 17,
      vars: 5,
      consts: [["defaultPageTemplate", ""], ["defaultNextTemplate", ""], ["defaultPreviousTemplate", ""], ["defaultFirstTemplate", ""], ["defaultLastTemplate", ""], [1, "pagination", 3, "ngClass"], [1, "pagination-first", "page-item", 3, "disabled"], [1, "pagination-prev", "page-item", 3, "disabled"], [1, "pagination-page", "page-item", 3, "active", "disabled"], [1, "pagination-next", "page-item", 3, "disabled"], [1, "pagination-last", "page-item", 3, "disabled"], [1, "pagination-first", "page-item"], ["href", "", 1, "page-link", 3, "click"], [3, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "pagination-prev", "page-item"], [1, "pagination-page", "page-item"], [1, "pagination-next", "page-item"], [1, "pagination-last", "page-item"]],
      template: function PaginationComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵelementStart(0, "ul", 5);
          ɵɵconditionalCreate(1, PaginationComponent_Conditional_1_Template, 3, 7, "li", 6);
          ɵɵconditionalCreate(2, PaginationComponent_Conditional_2_Template, 3, 7, "li", 7);
          ɵɵrepeaterCreate(3, PaginationComponent_For_4_Template, 3, 10, "li", 8, ɵɵrepeaterTrackByIdentity);
          ɵɵconditionalCreate(5, PaginationComponent_Conditional_5_Template, 3, 7, "li", 9);
          ɵɵconditionalCreate(6, PaginationComponent_Conditional_6_Template, 3, 7, "li", 10);
          ɵɵelementEnd();
          ɵɵtemplate(7, PaginationComponent_ng_template_7_Template, 1, 1, "ng-template", null, 0, ɵɵtemplateRefExtractor)(9, PaginationComponent_ng_template_9_Template, 1, 1, "ng-template", null, 1, ɵɵtemplateRefExtractor)(11, PaginationComponent_ng_template_11_Template, 1, 1, "ng-template", null, 2, ɵɵtemplateRefExtractor)(13, PaginationComponent_ng_template_13_Template, 1, 1, "ng-template", null, 3, ɵɵtemplateRefExtractor)(15, PaginationComponent_ng_template_15_Template, 1, 1, "ng-template", null, 4, ɵɵtemplateRefExtractor);
        }
        if (rf & 2) {
          ɵɵproperty("ngClass", ctx.classMap);
          ɵɵadvance();
          ɵɵconditional(ctx.boundaryLinks() ? 1 : -1);
          ɵɵadvance();
          ɵɵconditional(ctx.directionLinks() ? 2 : -1);
          ɵɵadvance();
          ɵɵrepeater(ctx.pages);
          ɵɵadvance(2);
          ɵɵconditional(ctx.directionLinks() ? 5 : -1);
          ɵɵadvance();
          ɵɵconditional(ctx.boundaryLinks() ? 6 : -1);
        }
      },
      dependencies: [NgClass, NgTemplateOutlet],
      encapsulation: 2,
      changeDetection: 1
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaginationComponent, [{
    type: Component,
    args: [{
      selector: "pagination",
      providers: [PAGINATION_CONTROL_VALUE_ACCESSOR],
      standalone: true,
      imports: [NgClass, NgTemplateOutlet],
      template: `<ul class="pagination" [ngClass]="classMap">
  @if (boundaryLinks()) {
    <li class="pagination-first page-item"
      [class.disabled]="noPrevious() || disabled()">
      <a class="page-link" href (click)="selectPage(1, $event)">
        <ng-container [ngTemplateOutlet]="customFirstTemplate() || defaultFirstTemplate"
          [ngTemplateOutletContext]="{disabled: noPrevious() || disabled(), currentPage: page}">
        </ng-container>
      </a>
    </li>
  }

  @if (directionLinks()) {
    <li class="pagination-prev page-item"
      [class.disabled]="noPrevious() || disabled()">
      <a class="page-link" href (click)="selectPage(page - 1, $event)">
        <ng-container [ngTemplateOutlet]="customPreviousTemplate() || defaultPreviousTemplate"
          [ngTemplateOutletContext]="{disabled: noPrevious() || disabled(), currentPage: page}">
        </ng-container>
      </a>
    </li>
  }

  @for (pg of pages; track pg) {
    <li
      [class.active]="pg.active"
      [class.disabled]="disabled() && !pg.active"
      class="pagination-page page-item">
      <a class="page-link" href (click)="selectPage(pg.number, $event)">
        <ng-container [ngTemplateOutlet]="customPageTemplate() || defaultPageTemplate"
          [ngTemplateOutletContext]="{disabled: disabled(), $implicit: pg, currentPage: page}">
        </ng-container>
      </a>
    </li>
  }

  @if (directionLinks()) {
    <li class="pagination-next page-item"
      [class.disabled]="noNext() || disabled()">
      <a class="page-link" href (click)="selectPage(page + 1, $event)">
        <ng-container [ngTemplateOutlet]="customNextTemplate() || defaultNextTemplate"
          [ngTemplateOutletContext]="{disabled: noNext() || disabled(), currentPage: page}">
        </ng-container>
      </a>
    </li>
  }

  @if (boundaryLinks()) {
    <li class="pagination-last page-item"
      [class.disabled]="noNext() || disabled()">
      <a class="page-link" href (click)="selectPage(totalPages, $event)">
        <ng-container [ngTemplateOutlet]="customLastTemplate() || defaultLastTemplate"
          [ngTemplateOutletContext]="{disabled: noNext() || disabled(), currentPage: page}">
        </ng-container>
      </a>
    </li>
  }
</ul>

<ng-template #defaultPageTemplate let-page>{{ page.text }}</ng-template>

<ng-template #defaultNextTemplate>{{ getText('next') }}</ng-template>

<ng-template #defaultPreviousTemplate>{{ getText('previous') }}</ng-template>

<ng-template #defaultFirstTemplate>{{ getText('first') }}</ng-template>

<ng-template #defaultLastTemplate>{{ getText('last') }}</ng-template>
`
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: PaginationConfig
  }, {
    type: ChangeDetectorRef
  }], {
    align: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "align",
        required: false
      }]
    }],
    maxSize: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "maxSize",
        required: false
      }]
    }],
    boundaryLinks: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "boundaryLinks",
        required: false
      }]
    }],
    directionLinks: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "directionLinks",
        required: false
      }]
    }],
    firstText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "firstText",
        required: false
      }]
    }],
    previousText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "previousText",
        required: false
      }]
    }],
    nextText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "nextText",
        required: false
      }]
    }],
    lastText: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "lastText",
        required: false
      }]
    }],
    rotate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "rotate",
        required: false
      }]
    }],
    pageBtnClass: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "pageBtnClass",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    customPageTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "customPageTemplate",
        required: false
      }]
    }],
    customNextTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "customNextTemplate",
        required: false
      }]
    }],
    customPreviousTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "customPreviousTemplate",
        required: false
      }]
    }],
    customFirstTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "customFirstTemplate",
        required: false
      }]
    }],
    customLastTemplate: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "customLastTemplate",
        required: false
      }]
    }],
    itemsPerPageInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "itemsPerPage",
        required: false
      }]
    }],
    totalItemsInput: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "totalItems",
        required: false
      }]
    }],
    numPages: [{
      type: Output,
      args: ["numPages"]
    }],
    pageChanged: [{
      type: Output,
      args: ["pageChanged"]
    }]
  });
})();
var PaginationModule = class _PaginationModule {
  static {
    this.ɵfac = function PaginationModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaginationModule)();
    };
  }
  static {
    this.ɵmod = ɵɵdefineNgModule({
      type: _PaginationModule,
      imports: [CommonModule, PagerComponent, PaginationComponent],
      exports: [PagerComponent, PaginationComponent]
    });
  }
  static {
    this.ɵinj = ɵɵdefineInjector({
      imports: [CommonModule]
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PaginationModule, [{
    type: NgModule,
    args: [{
      imports: [CommonModule, PagerComponent, PaginationComponent],
      exports: [PagerComponent, PaginationComponent]
    }]
  }], null, null);
})();
export {
  PagerComponent,
  PaginationComponent,
  PaginationConfig,
  PaginationModule
};
//# sourceMappingURL=ngx-bootstrap_pagination.js.map

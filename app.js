/**
 * gitcanvas — Enterprise Visual Site Builder & PR Engine Integration
 * Enforces zero truncation per output-skill rules.
 */

// Department Identity Database
const DEPARTMENTS = {
  finance: {
    name: "Jane Smith",
    avatar: "JS",
    deptTitle: "Finance",
    deptFull: "Finance & Accounting",
    badgeClass: "finance",
    bgClass: "bg-finance",
    defaultFile: "finance_q3_report.html",
    allowedFiles: ["finance_q3_report.html"],
    html: `<div class="container" style="max-width:1100px; margin:0 auto; padding:40px 24px; font-family:'Inter', sans-serif; background:#0b0d10; color:#f0f3f6;">
      <header style="border-bottom: 2px solid #1e242d; padding-bottom: 24px; margin-bottom: 32px; display: flex; justify-content: space-between; align-items: flex-end;">
        <div>
          <span style="background: rgba(129,201,149,0.15); color: #81c995; padding: 4px 12px; border-radius: 999px; font-weight: 600; font-size: 11px; display: inline-block; margin-bottom: 6px;">Q3 FISCAL AUDIT COMPLETE</span>
          <h1 style="font-size: 36px; font-weight: 800; color: #ffffff; letter-spacing: -0.02em;">Executive Financial Summary Q3 2026</h1>
        </div>
        <div style="font-size: 13px; color: #8e96a3; text-align: right;">
          <div>Prepared by: Finance & Accounting</div>
          <div>Date: July 26, 2026</div>
        </div>
      </header>

      <main>
        <section class="kpi-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-bottom: 40px;">
          <div class="kpi-card" style="background: #13171d; border: 1px solid #202732; border-radius: 12px; padding: 20px;">
            <div style="font-size: 12px; color: #8e96a3; margin-bottom: 8px;">Gross Quarterly Revenue</div>
            <div style="font-size: 28px; font-weight: 800; color: #ffffff;">$14.28M</div>
            <div style="font-size: 12px; color: #81c995; font-weight: 600; margin-top: 6px; display:flex; align-items:center; gap:4px;">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
              +18.4% YoY
            </div>
          </div>
          <div class="kpi-card" style="background: #13171d; border: 1px solid #202732; border-radius: 12px; padding: 20px;">
            <div style="font-size: 12px; color: #8e96a3; margin-bottom: 8px;">Operating Margin</div>
            <div style="font-size: 28px; font-weight: 800; color: #ffffff;">34.2%</div>
            <div style="font-size: 12px; color: #81c995; font-weight: 600; margin-top: 6px; display:flex; align-items:center; gap:4px;">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
              +2.1% Target Margin
            </div>
          </div>
          <div class="kpi-card" style="background: #13171d; border: 1px solid #202732; border-radius: 12px; padding: 20px;">
            <div style="font-size: 12px; color: #8e96a3; margin-bottom: 8px;">Net Profit (EBITDA)</div>
            <div style="font-size: 28px; font-weight: 800; color: #ffffff;">$4.86M</div>
            <div style="font-size: 12px; color: #81c995; font-weight: 600; margin-top: 6px; display:flex; align-items:center; gap:4px;">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
              +12.0% Growth
            </div>
          </div>
          <div class="kpi-card" style="background: #13171d; border: 1px solid #202732; border-radius: 12px; padding: 20px;">
            <div style="font-size: 12px; color: #8e96a3; margin-bottom: 8px;">Cash Reserves</div>
            <div style="font-size: 28px; font-weight: 800; color: #ffffff;">$32.10M</div>
            <div style="font-size: 12px; color: #81c995; font-weight: 600; margin-top: 6px;">Liquid Capital</div>
          </div>
        </section>

        <h2 style="font-size: 22px; font-weight: 700; color: #ffffff; margin-bottom: 16px; border-left: 4px solid #7cacff; padding-left: 12px;">Quarterly Performance Commentary</h2>
        <p style="font-size: 15px; color: #b0b8c5; margin-bottom: 24px; max-width: 80ch;">
          During Q3 2026, the company demonstrated disciplined fiscal management and sustained revenue growth across all primary business divisions. Operating cash flows remained robust, allowing for continued capital reinvestment into AI infrastructure while maintaining liquidity reserves.
        </p>

        <div style="background: #13171d; border: 1px solid #202732; border-radius: 12px; overflow: hidden; margin-bottom: 40px;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13.5px;">
            <thead>
              <tr style="background: #1a2028; color: #8e96a3; font-size: 11px;">
                <th style="padding: 14px 18px;">Business Division</th>
                <th style="padding: 14px 18px;">Q3 Budget</th>
                <th style="padding: 14px 18px;">Q3 Actual</th>
                <th style="padding: 14px 18px;">Variance ($)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 14px 18px; border-bottom: 1px solid #1c222b;">Enterprise Software Licenses</td>
                <td style="padding: 14px 18px; border-bottom: 1px solid #1c222b;">$6,200,000</td>
                <td style="padding: 14px 18px; border-bottom: 1px solid #1c222b;">$7,150,000</td>
                <td style="padding: 14px 18px; border-bottom: 1px solid #1c222b; color:#81c995; font-weight:600;">+$950,000</td>
              </tr>
              <tr>
                <td style="padding: 14px 18px; border-bottom: 1px solid #1c222b;">Cloud & Infrastructure Services</td>
                <td style="padding: 14px 18px; border-bottom: 1px solid #1c222b;">$4,500,000</td>
                <td style="padding: 14px 18px; border-bottom: 1px solid #1c222b;">$5,120,000</td>
                <td style="padding: 14px 18px; border-bottom: 1px solid #1c222b; color:#81c995; font-weight:600;">+$620,000</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="background: rgba(124, 172, 255, 0.08); border-left: 4px solid #7cacff; border-radius: 8px; padding: 20px 24px; margin-bottom: 40px; font-style: italic; color: #d0d8e5;">
          "Our Q3 financial performance reflects outstanding capital efficiency and strategic execution. We remain well-positioned to achieve our full-year FY2026 profitability milestones."
          <div style="font-style: normal; font-weight: 600; font-size: 13px; color: #7cacff; margin-top: 8px;">— Chief Financial Officer, Executive Board</div>
        </div>
      </main>
    </div>`
  },
  marketing: {
    name: "Carlos Mendez",
    avatar: "CM",
    deptTitle: "Marketing",
    deptFull: "Marketing & Product",
    badgeClass: "marketing",
    bgClass: "bg-marketing",
    defaultFile: "marketing_launch.html",
    allowedFiles: ["marketing_launch.html"],
    html: `<div style="font-family:'Inter', sans-serif; background-color: #08090b; color: #f5f5f7; padding:40px 24px;">
      <div style="max-width: 1100px; margin: 0 auto; text-align: center; padding: 60px 0;">
        <h1 style="font-size: 52px; font-weight: 800; line-height: 1.1; margin-bottom: 20px; color:#ffffff;">Accelerate Your Product Go-To-Market</h1>
        <p style="font-size: 18px; color: #9aa0a6; max-width: 600px; margin: 0 auto 32px;">The all-in-one AI platform designed for high-growth marketing teams and product leaders.</p>
        <button style="background: #7cacff; border: none; color: #040e1a; font-weight: 700; padding: 12px 28px; border-radius: 999px; cursor: pointer; font-size:15px;">Start Free Trial</button>
      </div>

      <div class="bento-grid" style="max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;">
        <div style="background: #121418; border: 1px solid #202329; border-radius: 16px; padding: 24px;">
          <h3 style="font-size: 18px; font-weight: 600; margin-bottom: 8px; color:#ffffff;">Automated Campaigns</h3>
          <p style="font-size: 14px; color: #8e959e;">Deploy multi-channel marketing campaigns driven by real-time customer analytics.</p>
        </div>
        <div style="background: #121418; border: 1px solid #202329; border-radius: 16px; padding: 24px;">
          <h3 style="font-size: 18px; font-weight: 600; margin-bottom: 8px; color:#ffffff;">High-Converting Copy</h3>
          <p style="font-size: 14px; color: #8e959e;">Generate executive-ready landing pages and ad creative tailored to your audience.</p>
        </div>
        <div style="background: #121418; border: 1px solid #202329; border-radius: 16px; padding: 24px;">
          <h3 style="font-size: 18px; font-weight: 600; margin-bottom: 8px; color:#ffffff;">Instant Publishing</h3>
          <p style="font-size: 14px; color: #8e959e;">Publish directly to production infrastructure with a single click.</p>
        </div>
      </div>
    </div>`
  },
  hr: {
    name: "Sarah Jenkins",
    avatar: "SJ",
    deptTitle: "HR",
    deptFull: "HR & Operations",
    badgeClass: "hr",
    bgClass: "bg-hr",
    defaultFile: "hr_directory.html",
    allowedFiles: ["hr_directory.html"],
    html: `<div style="font-family:'Inter', sans-serif; background-color: #0c0d0f; color: #e4e7eb; padding: 40px 24px;">
      <div style="max-width: 1000px; margin: 0 auto;">
        <h1 style="font-size: 36px; font-weight: 800; margin-bottom: 8px; color:#ffffff;">Leadership Team Directory</h1>
        <p style="font-size: 16px; color: #8a919d; margin-bottom: 32px;">Meet the team driving executive strategy and company growth.</p>
        <div class="team-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px;">
          <div style="background: #14161a; border: 1px solid #20232a; border-radius: 12px; padding: 20px; text-align: center;">
            <div style="width: 64px; height: 64px; background: #c3b1e1; color: #040e1a; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 700; margin: 0 auto 12px;">JS</div>
            <div style="font-size: 16px; font-weight: 600; color:#ffffff;">Jane Smith</div>
            <div style="font-size: 13px; color: #c3b1e1; margin-top: 4px;">Chief Financial Officer</div>
          </div>
          <div style="background: #14161a; border: 1px solid #20232a; border-radius: 12px; padding: 20px; text-align: center;">
            <div style="width: 64px; height: 64px; background: #7cacff; color: #040e1a; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 700; margin: 0 auto 12px;">MC</div>
            <div style="font-size: 16px; font-weight: 600; color:#ffffff;">Michael Chen</div>
            <div style="font-size: 13px; color: #7cacff; margin-top: 4px;">VP of Product & AI</div>
          </div>
          <div style="background: #14161a; border: 1px solid #20232a; border-radius: 12px; padding: 20px; text-align: center;">
            <div style="width: 64px; height: 64px; background: #f28b82; color: #040e1a; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 700; margin: 0 auto 12px;">AR</div>
            <div style="font-size: 16px; font-weight: 600; color:#ffffff;">Alex Rivera</div>
            <div style="font-size: 13px; color: #f28b82; margin-top: 4px;">Head of People & HR</div>
          </div>
        </div>
      </div>
    </div>`
  },
  admin: {
    name: "Alex Rivera",
    avatar: "AR",
    deptTitle: "Admin",
    deptFull: "Engineering / Admin",
    badgeClass: "admin",
    bgClass: "bg-admin",
    defaultFile: "finance_q3_report.html",
    allowedFiles: ["finance_q3_report.html", "marketing_launch.html", "hr_directory.html"],
    html: ""
  }
};

class StudioApp {
  constructor() {
    this.currentDeptKey = null;
    this.currentPersona = 'visual';
    this.currentFile = 'finance_q3_report.html';
    this.baselineHtml = '';
    this.currentHtml = '';
    this.diffAddCount = 0;
    this.diffDelCount = 0;
    this.editor = null;

    this.initDOM();
    this.initGrapesJS();
    this.bindEvents();
    // Do not auto-login on startup so the Department SSO Portal displays initially
  }

  initDOM() {
    this.loginScreen = document.getElementById('loginScreen');
    this.deptCards = document.querySelectorAll('.dept-card');

    this.userProfileHeader = document.getElementById('userProfileHeader');
    this.userAvatarSm = document.getElementById('userAvatarSm');
    this.userHeaderName = document.getElementById('userHeaderName');
    this.userDeptBadge = document.getElementById('userDeptBadge');
    this.btnLogout = document.getElementById('btnLogout');

    this.btnPersonaVisual = document.getElementById('btnPersonaVisual');
    this.btnPersonaDev = document.getElementById('btnPersonaDev');
    this.projectName = document.getElementById('projectName');

    this.btnUndo = document.getElementById('btnUndo');
    this.btnRedo = document.getElementById('btnRedo');

    this.btnModePreview = document.getElementById('btnModePreview');
    this.btnModeCode = document.getElementById('btnModeCode');
    this.btnModeDiff = document.getElementById('btnModeDiff');
    this.diffBadgeCount = document.getElementById('diffBadgeCount');

    this.vpDesktop = document.getElementById('vpDesktop');
    this.vpTablet = document.getElementById('vpTablet');
    this.vpMobile = document.getElementById('vpMobile');

    // Left Floating Dock Buttons
    this.dockBtnAdd = document.getElementById('dockBtnAdd');
    this.dockBtnStyle = document.getElementById('dockBtnStyle');
    this.dockBtnMedia = document.getElementById('dockBtnMedia');
    this.dockBtnTraits = document.getElementById('dockBtnTraits');
    this.dockBtnStructure = document.getElementById('dockBtnStructure');

    this.componentDrawer = document.getElementById('componentDrawer');
    this.btnCloseDrawer = document.getElementById('btnCloseDrawer');
    this.drawerTitleText = document.getElementById('drawerTitleText');

    this.panelAddElements = document.getElementById('panelAddElements');
    this.panelCustomizeStyles = document.getElementById('panelCustomizeStyles');
    this.panelMediaAssets = document.getElementById('panelMediaAssets');
    this.panelTraitsSettings = document.getElementById('panelTraitsSettings');
    this.panelStructureTree = document.getElementById('panelStructureTree');

    // Trait Inputs
    this.traitHref = document.getElementById('traitHref');
    this.traitTarget = document.getElementById('traitTarget');
    this.traitAlt = document.getElementById('traitAlt');
    this.btnSaveTraits = document.getElementById('btnSaveTraits');

    // Structure Tree Container
    this.structureTreeList = document.getElementById('structureTreeList');

    this.btnSubmitPrModal = document.getElementById('btnSubmitPrModal');
    this.prModalBackdrop = document.getElementById('prModalBackdrop');
    this.btnClosePrModal = document.getElementById('btnClosePrModal');
    this.btnCancelPr = document.getElementById('btnCancelPr');
    this.btnConfirmSubmitPr = document.getElementById('btnConfirmSubmitPr');
    this.modalDiffAdd = document.getElementById('modalDiffAdd');
    this.modalDiffDel = document.getElementById('modalDiffDel');

    this.prSuccessToast = document.getElementById('prSuccessToast');
    this.btnCloseToast = document.getElementById('btnCloseToast');

    this.iframeWrapper = document.getElementById('iframeWrapper');
    this.viewPreview = document.getElementById('viewPreview');
    this.viewCode = document.getElementById('viewCode');
    this.viewDiff = document.getElementById('viewDiff');
    this.codeViewer = document.getElementById('codeViewer');
    this.diffViewer = document.getElementById('diffViewer');
    this.currentFileName = document.getElementById('currentFileName');

    this.fileItems = document.querySelectorAll('.file-item');
    this.promptForm = document.getElementById('promptForm');
    this.promptInput = document.getElementById('promptInput');
    this.chatMessages = document.getElementById('chatMessages');
    this.chatUserDisplay = document.getElementById('chatUserDisplay');

    this.wixElemCards = document.querySelectorAll('.wix-elem-card');
  }

  initGrapesJS() {
    if (typeof grapesjs === 'undefined') {
      console.error('GrapesJS library not loaded');
      return;
    }

    this.editor = grapesjs.init({
      container: '#gjs',
      height: '100%',
      width: '100%',
      storageManager: false,
      panels: { defaults: [] },
      canvas: {
        styles: [
          'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap'
        ]
      },
      styleManager: {
        appendTo: '#gjs-styles-custom',
        sectors: [{
          name: 'Typography & Colors',
          open: true,
          buildProps: ['font-family', 'font-size', 'font-weight', 'color', 'text-align']
        }, {
          name: 'Background & Borders',
          open: true,
          buildProps: ['background-color', 'border', 'border-radius', 'box-shadow']
        }, {
          name: 'Spacing & Dimensions',
          open: false,
          buildProps: ['width', 'height', 'margin', 'padding']
        }]
      }
    });

    this.editor.on('load', () => {
      const doc = this.editor.Canvas.getDocument();
      if (doc && doc.body) {
        doc.body.style.backgroundColor = '#0b0d10';
        doc.body.style.margin = '0';
        doc.body.style.padding = '0';
        doc.body.style.color = '#f0f3f6';
      }
    });

    this.editor.on('component:selected', (component) => {
      this.attachWixToolbar(component);
      this.syncTraitsFromComponent(component);
    });

    this.editor.on('component:update component:add component:remove style:property:update', () => {
      this.syncFromGrapesJS();
    });
  }

  attachWixToolbar(component) {
    if (!component) return;

    const toolbarItems = [
      {
        attributes: { class: 'gjs-tb-item gjs-tb-edit', title: 'Edit Text Content' },
        label: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> <span>Edit</span>',
        command: (editor) => {
          editor.runCommand('core:rte:enable');
        }
      },
      {
        attributes: { class: 'gjs-tb-item gjs-tb-style', title: 'Open Style Manager' },
        label: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.92 0 1.7-.71 1.7-1.63 0-.44-.18-.85-.46-1.15-.27-.31-.44-.72-.44-1.18 0-.92.78-1.67 1.7-1.67h2.5c2.76 0 5-2.24 5-5 0-5.52-4.48-9.37-10-9.37z"/></svg> <span>Style</span>',
        command: () => {
          this.openDrawerTab('style');
        }
      }
    ];

    if (component.is('image')) {
      toolbarItems.push({
        attributes: { class: 'gjs-tb-item gjs-tb-media', title: 'Change Image Asset' },
        label: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg> <span>Change Image</span>',
        command: () => {
          this.openDrawerTab('media');
        }
      });
    }

    toolbarItems.push(
      {
        attributes: { class: 'gjs-tb-item gjs-tb-link', title: 'Link Settings' },
        label: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> <span>Link</span>',
        command: () => {
          this.openDrawerTab('traits');
        }
      },
      {
        attributes: { class: 'gjs-tb-item gjs-tb-clone', title: 'Duplicate Component' },
        label: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> <span>Duplicate</span>',
        command: 'tlb-clone'
      },
      {
        attributes: { class: 'gjs-tb-item gjs-tb-delete', title: 'Delete Component' },
        label: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg> <span>Delete</span>',
        command: 'tlb-delete'
      }
    );

    component.set('toolbar', toolbarItems);
  }

  bindEvents() {
    this.deptCards.forEach(card => {
      card.addEventListener('click', () => {
        const deptKey = card.dataset.dept;
        this.loginAs(deptKey);
      });
    });

    if (this.btnLogout) {
      this.btnLogout.addEventListener('click', () => this.logout());
    }

    if (this.btnUndo) {
      this.btnUndo.addEventListener('click', () => {
        if (this.editor && this.editor.UndoManager) {
          this.editor.UndoManager.undo();
          this.syncFromGrapesJS();
        }
      });
    }

    if (this.btnRedo) {
      this.btnRedo.addEventListener('click', () => {
        if (this.editor && this.editor.UndoManager) {
          this.editor.UndoManager.redo();
          this.syncFromGrapesJS();
        }
      });
    }

    this.fileItems.forEach(item => {
      item.addEventListener('click', () => {
        const file = item.dataset.file;
        const fileDept = item.dataset.dept;
        this.switchPageFile(file, fileDept);
      });
    });

    if (this.btnPersonaVisual) this.btnPersonaVisual.addEventListener('click', () => this.setPersona('visual'));
    if (this.btnPersonaDev) this.btnPersonaDev.addEventListener('click', () => this.setPersona('dev'));

    if (this.btnModePreview) this.btnModePreview.addEventListener('click', () => this.switchMode('preview'));
    if (this.btnModeCode) this.btnModeCode.addEventListener('click', () => this.switchMode('code'));
    if (this.btnModeDiff) this.btnModeDiff.addEventListener('click', () => this.switchMode('diff'));

    if (this.vpDesktop) this.vpDesktop.addEventListener('click', () => this.setViewport('desktop'));
    if (this.vpTablet) this.vpTablet.addEventListener('click', () => this.setViewport('tablet'));
    if (this.vpMobile) this.vpMobile.addEventListener('click', () => this.setViewport('mobile'));

    // Bind Left Floating Dock Buttons
    if (this.dockBtnAdd) this.dockBtnAdd.addEventListener('click', () => this.openDrawerTab('add'));
    if (this.dockBtnStyle) this.dockBtnStyle.addEventListener('click', () => this.openDrawerTab('style'));
    if (this.dockBtnMedia) this.dockBtnMedia.addEventListener('click', () => this.openDrawerTab('media'));
    if (this.dockBtnTraits) this.dockBtnTraits.addEventListener('click', () => this.openDrawerTab('traits'));
    if (this.dockBtnStructure) this.dockBtnStructure.addEventListener('click', () => this.openDrawerTab('structure'));

    if (this.btnCloseDrawer) {
      this.btnCloseDrawer.addEventListener('click', () => {
        if (this.componentDrawer) this.componentDrawer.classList.remove('open');
      });
    }

    // Media Asset Cards Click Handler
    document.querySelectorAll('.asset-card').forEach(card => {
      card.addEventListener('click', () => {
        const imgUrl = card.dataset.imgUrl;
        this.applyMediaAsset(imgUrl);
      });
    });

    // Save Traits Button
    if (this.btnSaveTraits) {
      this.btnSaveTraits.addEventListener('click', () => {
        this.saveTraitsToSelected();
      });
    }

    this.wixElemCards.forEach(card => {
      if (!card.classList.contains('asset-card')) {
        card.addEventListener('click', () => {
          const elemType = card.dataset.element;
          this.insertWixElement(elemType);
        });
      }
    });

    if (this.btnSubmitPrModal) {
      this.btnSubmitPrModal.addEventListener('click', () => {
        if (this.prModalBackdrop) this.prModalBackdrop.classList.remove('hidden');
      });
    }
    if (this.btnClosePrModal) {
      this.btnClosePrModal.addEventListener('click', () => {
        if (this.prModalBackdrop) this.prModalBackdrop.classList.add('hidden');
      });
    }
    if (this.btnCancelPr) {
      this.btnCancelPr.addEventListener('click', () => {
        if (this.prModalBackdrop) this.prModalBackdrop.classList.add('hidden');
      });
    }
    if (this.btnConfirmSubmitPr) {
      this.btnConfirmSubmitPr.addEventListener('click', () => {
        this.handlePullRequestSubmit();
      });
    }

    if (this.btnCloseToast) {
      this.btnCloseToast.addEventListener('click', () => {
        if (this.prSuccessToast) this.prSuccessToast.classList.add('hidden');
      });
    }

    if (this.promptForm) {
      this.promptForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (this.promptInput) {
          const text = this.promptInput.value.trim();
          if (text) {
            this.submitPrompt(text);
            this.promptInput.value = '';
          }
        }
      });
    }
  }

  openDrawerTab(tabName) {
    if (!this.componentDrawer) return;

    // Reset Dock Active State
    const dockBtns = [this.dockBtnAdd, this.dockBtnStyle, this.dockBtnMedia, this.dockBtnTraits, this.dockBtnStructure];
    dockBtns.forEach(b => { if (b) b.classList.remove('active'); });

    // Hide all Panels
    const panels = [this.panelAddElements, this.panelCustomizeStyles, this.panelMediaAssets, this.panelTraitsSettings, this.panelStructureTree];
    panels.forEach(p => { if (p) p.classList.add('hidden'); });

    this.componentDrawer.classList.add('open');

    let titleText = 'Add Elements';
    if (tabName === 'add') {
      titleText = 'Add Elements';
      if (this.dockBtnAdd) this.dockBtnAdd.classList.add('active');
      if (this.panelAddElements) this.panelAddElements.classList.remove('hidden');
    } else if (tabName === 'style') {
      titleText = 'Customize Styles';
      if (this.dockBtnStyle) this.dockBtnStyle.classList.add('active');
      if (this.panelCustomizeStyles) this.panelCustomizeStyles.classList.remove('hidden');
    } else if (tabName === 'media') {
      titleText = 'Media & Stock Assets';
      if (this.dockBtnMedia) this.dockBtnMedia.classList.add('active');
      if (this.panelMediaAssets) this.panelMediaAssets.classList.remove('hidden');
    } else if (tabName === 'traits') {
      titleText = 'Links & Element Settings';
      if (this.dockBtnTraits) this.dockBtnTraits.classList.add('active');
      if (this.panelTraitsSettings) this.panelTraitsSettings.classList.remove('hidden');
    } else if (tabName === 'structure') {
      titleText = 'Page Structure Tree';
      if (this.dockBtnStructure) this.dockBtnStructure.classList.add('active');
      if (this.panelStructureTree) this.panelStructureTree.classList.remove('hidden');
      this.renderStructureTree();
    }

    if (this.drawerTitleText) this.drawerTitleText.textContent = titleText;
  }

  syncTraitsFromComponent(component) {
    if (!component) return;
    const attrs = component.getAttributes() || {};
    if (this.traitHref) this.traitHref.value = attrs.href || '';
    if (this.traitTarget) this.traitTarget.value = attrs.target || '_self';
    if (this.traitAlt) this.traitAlt.value = attrs.alt || '';
  }

  saveTraitsToSelected() {
    if (!this.editor) return;
    const selected = this.editor.getSelected();
    if (!selected) {
      alert('Please select an element on canvas to set links or attributes.');
      return;
    }

    const attrs = {};
    if (this.traitHref && this.traitHref.value) attrs.href = this.traitHref.value;
    if (this.traitTarget && this.traitTarget.value) attrs.target = this.traitTarget.value;
    if (this.traitAlt && this.traitAlt.value) attrs.alt = this.traitAlt.value;

    selected.addAttributes(attrs);
    this.syncFromGrapesJS();
    alert('Element attributes saved successfully!');
  }

  applyMediaAsset(url) {
    if (!this.editor) return;
    const selected = this.editor.getSelected();
    if (selected && selected.is('image')) {
      selected.set('src', url);
    } else {
      const snippet = `<img src="${url}" style="max-width:100%; border-radius:12px; margin:20px 0;" alt="Stock asset">`;
      this.insertSnippet(snippet);
    }
    this.syncFromGrapesJS();
  }

  renderStructureTree() {
    if (!this.structureTreeList || !this.editor) return;
    const wrapper = this.editor.getWrapper();
    const components = wrapper.components();

    let html = '';
    const traverse = (comp, depth = 0) => {
      const tag = comp.get('tagName') || 'div';
      const name = comp.get('name') || comp.get('classes').pluck('name').join('.') || tag;
      const indent = depth * 12;

      html += `<div class="tree-item" style="margin-left:${indent}px;" data-cid="${comp.cid}">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
        <span>${this.escapeHtml(name)}</span>
        <span class="tree-tag">&lt;${tag}&gt;</span>
      </div>`;

      comp.components().each(c => traverse(c, depth + 1));
    };

    components.each(c => traverse(c, 0));
    this.structureTreeList.innerHTML = html || '<div class="tree-item">Empty Page</div>';

    this.structureTreeList.querySelectorAll('.tree-item').forEach(item => {
      item.addEventListener('click', () => {
        const cid = item.dataset.cid;
        const targetComp = this.findComponentByCid(wrapper, cid);
        if (targetComp) {
          this.editor.select(targetComp);
          const el = targetComp.getEl();
          if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }

  findComponentByCid(parent, cid) {
    if (parent.cid === cid) return parent;
    let found = null;
    parent.components().each(c => {
      if (!found) found = this.findComponentByCid(c, cid);
    });
    return found;
  }

  insertSnippet(snippet) {
    const selected = this.editor.getSelected();
    if (selected && selected.parent()) {
      selected.parent().append(snippet, { at: selected.index() + 1 });
    } else {
      this.editor.getWrapper().append(snippet);
    }
  }

  insertWixElement(type) {
    if (!this.editor) return;

    let snippet = '';
    switch (type) {
      case 'kpi-card':
        snippet = `
          <div class="kpi-card" style="background: #13171d; border: 1px solid #202732; border-radius: 12px; padding: 20px;">
            <div style="font-size: 12px; color: #8e96a3; margin-bottom: 8px;">Operating Cash Flow</div>
            <div style="font-size: 28px; font-weight: 800; color: #ffffff;">$8.42M</div>
            <div style="font-size: 12px; color: #81c995; margin-top: 6px; display:flex; align-items:center; gap:4px;">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
              +14.6% vs Forecast
            </div>
          </div>`;
        break;
      case 'finance-table':
        snippet = `
          <div style="background: #13171d; border: 1px solid #202732; border-radius: 12px; overflow: hidden; margin: 20px 0;">
            <table style="width: 100%; border-collapse: collapse; text-align: left;">
              <thead>
                <tr style="background: #1a2028; color: #8e96a3; font-size: 11px;">
                  <th style="padding: 12px;">Quarter</th>
                  <th style="padding: 12px;">Target ($)</th>
                  <th style="padding: 12px;">Actual ($)</th>
                  <th style="padding: 12px;">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="padding: 12px;">Q1 2026</td>
                  <td style="padding: 12px;">$12.0M</td>
                  <td style="padding: 12px;">$12.8M</td>
                  <td style="padding: 12px; color: #81c995;">Achieved</td>
                </tr>
              </tbody>
            </table>
          </div>`;
        break;
      case 'exec-quote':
        snippet = `
          <div style="background: rgba(124, 172, 255, 0.08); border-left: 4px solid #7cacff; border-radius: 8px; padding: 20px 24px; margin: 20px 0; font-style: italic; color: #d0d8e5;">
            "Sustained quarterly performance underscores our strategic focus on operational productivity and financial resilience."
            <div style="font-style: normal; font-weight: 600; color: #7cacff; font-size: 13px; margin-top: 8px;">— Executive Vice President of Finance</div>
          </div>`;
        break;
      case 'hero-title':
        snippet = `<h1 style="font-size: 36px; font-weight: 800; color: #ffffff; margin: 24px 0;">New Strategic Initiative 2026</h1>`;
        break;
      case 'paragraph':
        snippet = `<p style="font-size: 15px; color: #b0b8c5; margin: 16px 0;">Click here to edit this paragraph and insert relevant operational notes or executive commentary.</p>`;
        break;
    }

    this.insertSnippet(snippet);
    this.syncFromGrapesJS();
  }

  loginAs(deptKey) {
    this.currentDeptKey = deptKey;
    const dept = DEPARTMENTS[deptKey];

    if (this.loginScreen) this.loginScreen.classList.add('hidden');

    if (this.userAvatarSm) {
      this.userAvatarSm.textContent = dept.avatar;
      this.userAvatarSm.className = `user-avatar-sm ${dept.bgClass}`;
    }
    if (this.userHeaderName) this.userHeaderName.textContent = dept.name;
    if (this.userDeptBadge) this.userDeptBadge.textContent = dept.deptTitle;
    if (this.chatUserDisplay) this.chatUserDisplay.textContent = `${dept.name} [${dept.deptTitle}]`;

    this.fileItems.forEach(item => {
      const fileDept = item.dataset.dept;
      item.classList.remove('active', 'locked');

      if (deptKey === 'admin' || fileDept === deptKey) {
        if (item.dataset.file === dept.defaultFile) {
          item.classList.add('active');
        }
      } else {
        item.classList.add('locked');
      }
    });

    this.currentFile = dept.defaultFile;
    if (this.currentFileName) this.currentFileName.textContent = this.currentFile;
    this.baselineHtml = deptKey === 'admin' ? DEPARTMENTS.finance.html : dept.html;
    this.currentHtml = this.baselineHtml;
    if (this.projectName) this.projectName.textContent = `${dept.deptFull} Web Portal`;

    if (this.editor) {
      this.editor.setComponents(this.currentHtml);
      const doc = this.editor.Canvas.getDocument();
      if (doc && doc.body) {
        doc.body.style.backgroundColor = '#0b0d10';
        doc.body.style.color = '#f0f3f6';
      }
    }

    this.updateCodeView();
    this.updateRealtimeDiff();
  }

  logout() {
    this.currentDeptKey = null;
    if (this.loginScreen) this.loginScreen.classList.remove('hidden');
  }

  switchPageFile(file, fileDept) {
    if (this.currentDeptKey !== 'admin' && fileDept !== this.currentDeptKey) {
      alert(`Department Access Required:\n\nThis page (${file}) is restricted to ${DEPARTMENTS[fileDept].deptFull} members.\nLog in as ${DEPARTMENTS[fileDept].name} or Admin to access.`);
      return;
    }

    this.fileItems.forEach(item => item.classList.remove('active'));
    const targetItem = Array.from(this.fileItems).find(i => i.dataset.file === file);
    if (targetItem) targetItem.classList.add('active');

    this.currentFile = file;
    if (this.currentFileName) this.currentFileName.textContent = file;
    this.baselineHtml = DEPARTMENTS[fileDept].html;
    this.currentHtml = this.baselineHtml;

    if (this.editor) {
      this.editor.setComponents(this.currentHtml);
      const doc = this.editor.Canvas.getDocument();
      if (doc && doc.body) {
        doc.body.style.backgroundColor = '#0b0d10';
        doc.body.style.color = '#f0f3f6';
      }
    }

    this.updateCodeView();
    this.updateRealtimeDiff();
  }

  syncFromGrapesJS() {
    if (!this.editor) return;
    this.currentHtml = this.editor.getHtml();
    this.updateCodeView();
    this.updateRealtimeDiff();
  }

  updateRealtimeDiff() {
    if (!this.diffViewer) return;

    const baseLines = (this.baselineHtml || '').split('\n');
    const currLines = (this.currentHtml || '').split('\n');

    let diffHtml = '';
    let addCount = 0;
    let delCount = 0;

    const maxLen = Math.max(baseLines.length, currLines.length);
    for (let i = 0; i < maxLen; i++) {
      const bLine = baseLines[i];
      const cLine = currLines[i];

      if (bLine === cLine) {
        if (bLine !== undefined) {
          diffHtml += `<span style="color:#666666;">  ${this.escapeHtml(bLine)}</span>\n`;
        }
      } else {
        if (bLine !== undefined) {
          diffHtml += `<span class="diff-line-del">- ${this.escapeHtml(bLine)}</span>\n`;
          delCount++;
        }
        if (cLine !== undefined) {
          diffHtml += `<span class="diff-line-add">+ ${this.escapeHtml(cLine)}</span>\n`;
          addCount++;
        }
      }
    }

    this.diffAddCount = addCount;
    this.diffDelCount = delCount;

    if (this.diffBadgeCount) {
      this.diffBadgeCount.textContent = `+${addCount} -${delCount}`;
    }

    if (this.modalDiffAdd) this.modalDiffAdd.textContent = `+${addCount} lines added`;
    if (this.modalDiffDel) this.modalDiffDel.textContent = `-${delCount} lines deleted`;

    this.diffViewer.innerHTML = diffHtml || '<span style="color:#81c995;">No git diffs — Live visual DOM matches baseline code.</span>';
  }

  escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  handlePullRequestSubmit() {
    const dept = DEPARTMENTS[this.currentDeptKey || 'finance'];
    if (this.btnConfirmSubmitPr) {
      this.btnConfirmSubmitPr.disabled = true;
      this.btnConfirmSubmitPr.textContent = 'Submitting PR to GitHub...';
    }

    setTimeout(() => {
      if (this.prModalBackdrop) this.prModalBackdrop.classList.add('hidden');
      if (this.btnConfirmSubmitPr) {
        this.btnConfirmSubmitPr.disabled = false;
        this.btnConfirmSubmitPr.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Submit PR #42 for Review`;
      }

      if (this.prSuccessToast) this.prSuccessToast.classList.remove('hidden');

      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      if (this.chatMessages) {
        const prMsg = document.createElement('div');
        prMsg.className = 'chat-bubble ai-bubble';
        prMsg.innerHTML = `
          <div class="bubble-header">
            <span class="ai-avatar">GitHub Integration</span>
            <span class="time-stamp">${time}</span>
          </div>
          <div class="bubble-content">
            <strong>Pull Request Created:</strong> <code>PR #42</code> submitted by <strong>${dept.name} (${dept.deptTitle})</strong> from branch <code>${this.currentDeptKey || 'finance'}/q3-report-updates-july26</code> into <code>main</code>. Diff: <strong>+${this.diffAddCount} / -${this.diffDelCount} lines</strong>.
          </div>
        `;
        this.chatMessages.appendChild(prMsg);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
      }
    }, 700);
  }

  setPersona(persona) {
    this.currentPersona = persona;
    if (persona === 'visual') {
      document.body.classList.add('visual-mode-active');
      if (this.btnPersonaVisual) this.btnPersonaVisual.classList.add('active');
      if (this.btnPersonaDev) this.btnPersonaDev.classList.remove('active');
    } else {
      document.body.classList.remove('visual-mode-active');
      if (this.btnPersonaDev) this.btnPersonaDev.classList.add('active');
      if (this.btnPersonaVisual) this.btnPersonaVisual.classList.remove('active');
    }
  }

  submitPrompt(text) {
    if (!this.chatMessages) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-bubble user-bubble';
    userMsg.innerHTML = `<div class="bubble-header"><span class="ai-avatar">Action Log</span><span class="time-stamp">${time}</span></div><div>${text}</div>`;
    this.chatMessages.appendChild(userMsg);
    this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
  }

  switchMode(mode) {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.stage-view').forEach(v => v.classList.remove('active'));

    if (mode === 'preview') {
      if (this.btnModePreview) this.btnModePreview.classList.add('active');
      if (this.viewPreview) this.viewPreview.classList.add('active');
    } else if (mode === 'code') {
      if (this.btnModeCode) this.btnModeCode.classList.add('active');
      if (this.viewCode) this.viewCode.classList.add('active');
      this.updateCodeView();
    } else if (mode === 'diff') {
      if (this.btnModeDiff) this.btnModeDiff.classList.add('active');
      if (this.viewDiff) this.viewDiff.classList.add('active');
      this.updateRealtimeDiff();
    }
  }

  setViewport(vp) {
    if (this.vpDesktop) this.vpDesktop.classList.remove('active');
    if (this.vpTablet) this.vpTablet.classList.remove('active');
    if (this.vpMobile) this.vpMobile.classList.remove('active');

    if (this.iframeWrapper) this.iframeWrapper.className = 'iframe-container-wrapper';

    if (vp === 'desktop') {
      if (this.vpDesktop) this.vpDesktop.classList.add('active');
    } else if (vp === 'tablet') {
      if (this.vpTablet) this.vpTablet.classList.add('active');
      if (this.iframeWrapper) this.iframeWrapper.classList.add('viewport-tablet');
    } else if (vp === 'mobile') {
      if (this.vpMobile) this.vpMobile.classList.add('active');
      if (this.iframeWrapper) this.iframeWrapper.classList.add('viewport-mobile');
    }
  }

  updateCodeView() {
    if (this.codeViewer) this.codeViewer.textContent = this.currentHtml;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.app = new StudioApp();
});

# Martech hand-off

Everything below is scaffolded **off**. To ship it, set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json`, then re-run `deploy/scripts/martech-scaffold.mjs` and `dynamics/scripts/dynamics-check.mjs` to confirm the enabled tags load. Enabled tags load on `www.accaglobal.com` only; preview with `?martech=on` (add `&consent=accept` to grant every category).

## Consent

- **CMP:** OneTrust · `data-domain-script` = `0190c628-ca83-7526-8943-e9b4aeffb07a`
- **The tag manager injects the CMP on the source.** Leave `consent.cmp` disabled unless you remove that rule; enabling both loads it twice.
- **Model `owner-decision`:** no evidence of consent gating inside the tag manager. Keep the source behaviour (route `category` null), or set a route `category` to a consent group id to load that tag manager only once the group is granted.
- **Categories** (default rule set of 2 geo rule sets — the CMP applies them, nothing to port): `C0004` Targeting Cookies (inactive) · `C0001` Strictly Necessary Cookies (always active) · `C0003` Functional Cookies (inactive) · `C0005` Social Media Cookies (inactive) · `C0002` Performance Cookies (inactive)

## Routes

| id | vendor | src | CMP groups listing its host | enabled |
|---|---|---|---|---|
| adobe-launch | Adobe Launch | `https://assets.adobedtm.com/bd662320aaa7/98675746a2e2/launch-EN4c8bea9d45114431a8bc35a4ce50e9d9.min.js` | C0004 | false |
| google-tag-manager-1 | Google Tag Manager | `https://www.googletagmanager.com/gtag/js?id=DC-9391713` | — | false |
| google-tag-manager-2 | Google Tag Manager | `https://www.googletagmanager.com/gtag/js?id=AW-968628456&cx=c&gtm=4e6ce0` | — | false |
| google-tag-manager-3 | Google Tag Manager | `https://www.googletagmanager.com/gtag/js?id=G-9MF1E7M2TP` | — | false |
| google-tag-manager-4 | Google Tag Manager | `https://www.googletagmanager.com/gtag/js?id=G-J7W3P5MX6E` | — | false |
| google-tag-manager-5 | Google Tag Manager | `https://www.googletagmanager.com/gtag/js?id=AW-968628456&cx=c&gtm=4e6ce1h2` | — | false |

Also seen, not routed (loaded by the tag manager or inline on the source — confirm each still fires): analytics: Google Analytics / Ads · analytics: session replay · marketing: ad / retargeting pixel.

## Rewrite before go-live

These read the old URLs or DOM and will not match the migrated pages:
- rule `RL01db08e653c84752b8c6a7c42f9387fd` PLR--accaglobal|ILA|students--gtag conversion--targeting--Ptarmigan — paths `/en/campaigns/accountancy-redefined/audiences/students.html`
- rule `RL046b12e9bf8245ed8b34efe3c8f85e37` EBR--accaglobal|ProDipSust|Buynow--linkedIn|Meta--conversion--targeting — selectors `#main > div.page-main__content-area.grid-container > div > div.main.grid-col.grid-col--11-12-at-screen960 > div > div.main__right.grid-col.grid-col--5-12-at-screen1000.grid-col--4-12-at-screen1400 > div.related-panel.related-panel--additional-info > div.related-panel__button-container.rf-btn-container > a`, `#main > div.page-main__content-area.grid-container > div > div.main.grid-col.grid-col--11-12-at-screen960 > div > div.main__left.grid-col.grid-col--7-12-at-screen1000.grid-col--8-12-at-screen1400 > div.body-copy > div > div > p:nth-child(10) > a`, `#main > div.page-main__content-area.grid-container > div > div.main.grid-col.grid-col--11-12-at-screen960 > div > div.main__left.grid-col.grid-col--7-12-at-screen1000.grid-col--8-12-at-screen1400 > div.body-copy > div > div > p:nth-child(2) > a`, `#main > div.page-main__content-area.grid-container > div > div.main.grid-col.grid-col--11-12-at-screen960 > div > div.main__left.grid-col.grid-col--7-12-at-screen1000.grid-col--8-12-at-screen1400 > div.body-copy > div > div > p:nth-child(3) > a`
- rule `RL06ae3c743d20483285d17941102487f8` PLR\u2014accaglobal|byallaccounts--targeting — paths `/.*/en/study-with-acca/by-all-accounts\\.html\\?status=success`
- rule `RL0836b21f28944f8497b3a90cf44c17cb` EBR--ciam|createaccount--gtag--conversion--omnicom — selectors `#SetIsSignUpExchange`
- rule `RL0960eb42963441dc8b57d6aaf57962c1` PLR--accaglobal|IR--FB--Base--Targeting--Ptarmigan — paths `/acca-registration-intro.html`, `/before-you-start-your-application.html`, `/support-from-your-organisation.html`, `/apply-for-apprenticeship.html`, `/choose-your-qualification.html`
- rule `RL09bb6c21965d416d9ef79cc29d5a4a58` PLR--accaglobal|ILA|affiliates--gtag conversion--targeting--Ptarmigan — paths `/en/campaigns/accountancy-redefined/audiences/affiliates.html`
- rule `RL0a55ada6f7334c57b728f2841ec706c2` PLR--accaglobal only--marketing tags--targeting  — paths `/*/en/study-with-acca/campaigns/see-what-i-see.html`
- rule `RL0d944e4a16b04fb0ad7fc0c93719c272` EBR--accaglobal|IR_Triage|Apprenticeship--FB|DC--Conversion--Targeting--Ptarmigan — paths `/acca-registration-intro.html` — selectors `#teaser-outline-7471b19bd8`
- rule `RL0f4edc10f2f348a298f633a1184bc8eb` PLR--accaglobal|ILA|members--gtag conversion--targeting--Ptarmigan — paths `/en/campaigns/accountancy-redefined/audiences/members.html`
- rule `RL0f60f4a7af0541749ed4a76629a1fd26` PLR--accaglobal|ILA|employers--gtag conversion--targeting--Ptarmigan  — paths `/en/campaigns/accountancy-redefined/audiences/employers.html`
- rule `RL1176088f600740bd91ef6d268732fd88` EBR--accaglobal|brilliance-africa--config--schbang--targeting — paths `/gb/en/study-with-acca/campaigns/accounting-for-brilliance-africa.html` — selectors `#teaser-text-box-c55894276e-cta-3533e7f35e`
- rule `RL135359be2ba64801aa2f05a5bdd8b9d6` AA - Region Selector Click — selectors `#header-region-select > a > span.rf-country-selector-trigger__text.country`
- rule `RL154186f9ee554526ba4f221e65965d92` PLR--accaglobal|OneStepAhead--DC--pageview--targeting--Ptarmigan-EEMA — paths `/gb/en/cam/acca-one-step-ahead.html`
- rule `RL156c86974ee54216a4f87a8118717305` AA \u2013 IR \u2013 Field Error — selectors `#mainContent > div.alert.alert-block.alert-danger`
- rule `RL15dc595ec21145a1965fc193559ebb4f` chatbot launch--performance — selectors `#webchat-launch-button`
- rule `RL171e6c7e43db457696744762ef55772e` EBR--accaglobal|OneStepAhead--DC--ContactTeam--targeting--Ptarmigan-EEMA — paths `/gb/en/cam/acca-one-step-ahead.html` — selectors `#main > div.content-section.no-padding > div > div > div.col-md-10.content-main.left-border > div:nth-child(2) > div > div > div.columnSplitter.section > div > div > div.col-xs-12.col-sm-6.col-md-8 > div > div.linkList.section > div > ul > li > a, #main > div.content-section.no-padding > div > div > div.col-md-10.content-main.left-border > div:nth-child(2) > div > div > div.datePromo.section > div > div > div > div > a, #main > div.content-section.no-padding > div > div > div.col-md-10.content-main.left-border > div:nth-child(2) > div > div > div.datePromo.section > div > div > div > div > a > span.rf-btn__icon-container a`
- rule `RL17d30871ef924999bc4404bdbc36c49e` EBR--accaglobal|DiscoverYourPotential--LI--conversion--Targeting--Ptarmigan — paths `/gb/en/study-with-acca/discover-your-potential.html` — selectors `#new_form > div.button.aem-GridColumn.aem-GridColumn--default--12`
- rule `RL1a6f0fe37ff7423d8dee4327ac6f837e` AA - Product Card Apply Now Clicks — paths `/choose-your-qualification.html`, `/apply-for-apprenticeship.html`
- rule `RL1ad45ec49df4442cada94c88326151ac` EBR--accaglobal|acca-in|register--GA4--performance--Schbang — paths `/en/study-with-acca/campaigns/acca-in.html` — selectors `#teaser-text-box-8546aff441-cta-0a686f4e0e`
- rule `RL1b31b42295d54632ba3710f696e9852e` PLR--accaglobal|changers|thankyou--targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/career-changers-and-restarters/thank-you.html`
- rule `RL1c85529f10c34568bf41026a445f4b8f` EBR--accaglobal|ByAllAccounts|subscribetopodcast--LI--conversion--Targeting--Ptarmigan — paths `/gb/en/study-with-acca/by-all-accounts.html` — selectors `#new_form > div.button.aem-GridColumn.aem-GridColumn--default--12`
- rule `RL1cdc4cee24fd4c1bb75c2b7051959dfb` EBR--accaglobal|strongpublicservices---gtag--targeting--ptarmigan — paths `/en/campaigns/strong-public-services-start-with-strong-public-finance.html` — selectors `a`
- rule `RL1d5b5171c1f84871bcd77304c3c4b3ca` EBR--accaglobal|strongps|requestinfo--gtag--conversion--omnicom--targeting copy — paths `/gb/en/campaigns/strong-public-services-start-with-strong-public-finance.html`
- rule `RL1f339deb689a4f388672a827c8be7619` EBR--accaglobal|affiliates_MyACCA--LI--conversion--targeting — paths `/en/affiliates/choosing-the-right-objectives.html` — selectors `#main > div.page-main__content-area.grid-container > div > div.main.grid-col.grid-col--9-12-at-screen960.grid-col--10-12-at-screen1200 > div > div.main__right.grid-col.grid-col--5-12-at-screen1000.grid-col--4-12-at-screen1400 > div.related-panel.related-panel--additional-info > div.related-panel__button-container.rf-btn-container > a`, `#main > div.page-main__content-area.grid-container > div > div.main.grid-col.grid-col--9-12-at-screen960.grid-col--10-12-at-screen1200 > div > div.main__left.grid-col.grid-col--7-12-at-screen1000.grid-col--8-12-at-screen1400 > div > div:nth-child(6) > div > div > p:nth-child(6) > a`, `#footer-top > div > div > div:nth-child(2) > ul > li:nth-child(1) > a`, `#header-main-right > div.rf-header-controls__buttons > a.rf-header-controls__button.rf-btn.rf-btn--hollow.rf-btn--iconed > span.rf-btn__text`, `#header-main-right > div.rf-header-controls__buttons > a.rf-header-controls__button.rf-btn.rf-btn--hollow.rf-btn--iconed > span.rf-btn__icon-container > span:nth-child(1)`
- rule `RL26e11544735b43c8ad9dedbbd0bbb108` EBR--accaglobal|EnterAnExam_BookYourExamNowButton--DC--conversion--targeting--Ptarmigan — paths `/.*/en/student/exam-entry-and-administration/enter-an-exam\\.html` — selectors `#main > div > div.grid-row > div.main.grid-col.grid-col--9-12-at-screen960.grid-col--10-12-at-screen1200 > div > div > div.article-container > div.topInsertnull > div.rf-hub-trio-container > div > div > div > a > div > div`
- rule `RL29e77a9fd0c94ba2bc22716067d95917` PLR--accaglobal|StudentsSubs--DC--conversion--targeting--Ptarmigan — paths `/.*/en/student/your-subscription\\.html`
- rule `RL2f10572ed05445cea018e763aca5bf2f` PLR--accaglobal|seewhatisee--LI--conversion--targeting--INL — paths `/*/en/study-with-acca/campaigns/see-what-i-see.html`
- rule `RL2f19a87014b24075b7a6c7088db7c392` EBR--accaglobal|ByAllAccounts_SubscribeUpdates--DC--conversion--targeting--Ptarmigan — paths `/.*/en/study-with-acca/by-all-accounts\\.html` — selectors `#anchor > div.cmp-teaser__content > div > a`, `#list-ac020d25ec > div.cmp-episodes-list__container > button > div.cmp-episodes-list-teaser__content__container > div.cmp-episodes-list-teaser__cta > span.cmp-episodes-list-teaser__link.subscribe-action`
- rule `RL30e32557d758496d9ae19325e880d2ef` EBR--login.ciam--GA4--event--performance--Ptarmigan — selectors `#next`
- rule `RL32f8cd03199e4b71ac0b37aae24596b8` EBR--accaglobal|members|MyACCAbutton--gtag--conversion--omnicom--targeting — selectors `.button--myacca a`
- rule `RL33d0a378ac264845b4fe349f82b93ff5` EBR--accaglobal|psapprent|contactus--gtag--conversion--omnicom--targeting — paths `/uk/en/employer/acca-apprenticeships/our-apprenticeships/england/public-sector-apprenticeship.html`
- rule `RL3a442e92c2b7466997c9c55bbb7ff6bd` EBR--accaglobal|IR_Choose|ACCA--FB|DC--Conversion--Targeting--Ptarmigan — paths `/choose-your-qualification.html` — selectors `#product-card-c53b197262-cta-986e2e892c`
- rule `RL3ad42742a49540229e93f7b859a93d7a` EBR--accaglobal|affiliatesSubs|RenewNow--DC|LI--conversion--targeting--Ptarmigan — paths `/.*/en/affiliates/your-future/your-subscription\\.html` — selectors `#main > div.page-main__content-area.grid-container > div > div.main.grid-col.grid-col--9-12-at-screen960.grid-col--10-12-at-screen1200 > div > div.main__left.grid-col.grid-col--7-12-at-screen1000.grid-col--8-12-at-screen1400 > div > div.related-panel.related-panel--additional-info > div.related-panel__button-container.rf-btn-container > a`
- rule `RL3d33b7a1aa594e649861adccf39fea85` PLR--accaglobal|nouni|thankyou--targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/not-going-to-university/thank-you.html`
- rule `RL3f5916a01fa1420f8813d2bb4766a601` PLR\u2014accaglobal|discoveryourpotential|thankyou--lead--targeting — paths `/.*/en/study-with-acca/discover-your-potential/thank-you\\.html`
- rule `RL4000bd50c7ff455dbeac30fa2054960e` EBR--accaglobal|renewsub--gtag|FB--targeting--ptarmigan — paths `/gb/en/campaigns/renew-your-subscription.html` — selectors `#button-5d2830bc6d`, `#teaser-promo-b0d488e67c-cta-f4e7abaf45`, `#teaser-video-5d2793570a-cta-5ff2b0a6ad > span`, `#teaser-video-4b00d503b8-cta-059942ab2d > span`, `#teaser-mega-cta-eef924173d-cta-339a79f2d8`, `#teaser-hero-5b7bf4f50c > div.cmp-teaser__content > div > p:nth-child(1) > a`
- rule `RL44bfb9c1fba347e09dceb5f5fbf11d5c` EBR--accaglobal|ByAllAccounts_SubscribeToListen--DC--conversion--targeting--Ptarmigan — paths `/.*/en/study-with-acca/by-all-accounts\\.html` — selectors `#new_form > div.button.aem-GridColumn.aem-GridColumn--default--12`
- rule `RL48b1c9c1cb8b4c1c8aee8be3003ec602` AA - IR - Payment Amount Storage  — selectors `#btnAdyen`
- rule `RL4ae556ac29624284b3e84f2b893aa1de` PLR--accaglobal|acca-x--gtag--conversion--targeting--Ptarmigan — paths `/gb/en/student/tuition-study-options/different-tuition/acca-x-online-courses-from-acca.html`
- rule `RL4b5aefb21486465abaa17289bbc3b63e` EBR--accaglobal|IR_Choose|DipIFR--FB|DC--Conversion--Targeting--Ptarmigan — paths `/choose-your-qualification.html` — selectors `#product-card-0c1dc8fabf-cta-a68db865bb`
- rule `RL4c35319ab3894fe2b72db6636a644d57` PLR--accaglobal|changers--gtag--conversion--targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/career-changers-and-restarters.html`
- rule `RL4ce8a7555ea848f7890b640fdf6eecc3` PLR--accaglobal|brilliance-africa--conversion--schbang--targeting — paths `/gb/en/study-with-acca/campaigns/accounting-for-brilliance-africa/thank-you.html`
- rule `RL51ebae58a271469f8c3967165288c13f` PLR--accaglobal|ILA|timeline--gtag conversion--targeting--Ptarmigan — paths `/en/campaigns/accountancy-redefined/future-acca-qualification/timeline.html`
- rule `RL5300058e858b411997327ce523884120` EBR--accaglobal|affiliatesSubs|ContactUs--DC--conversion--targeting--Ptarmigan — paths `/.*/en/affiliates/your-future/your-subscription\\.html` — selectors `#main > div.page-main__content-area.grid-container > div > div.main.grid-col.grid-col--9-12-at-screen960.grid-col--10-12-at-screen1200 > div > div.main__right.grid-col.grid-col--5-12-at-screen1000.grid-col--4-12-at-screen1400 > div:nth-child(3) > div.related-panel__button-container.rf-btn-container > a`
- rule `RL55cc96afb04f431db071636f79070a28` PLR--accaglobal|EnterAnExam--DC--conversion--targeting--Ptarmigan — paths `/.*/en/student/exam-entry-and-administration/enter-an-exam\\.html`
- rule `RL57740a9f9b95403eb4789464c9cf77a7` EBR--accaglobal|acca-in|book_timeslot--Meta--targeting--Schbang — paths `/en/study-with-acca/campaigns/acca-in.html` — selectors `#teaser-outline-f510d7d566-cta-1a49c48cfe > span`
- rule `RL5ada584d8f894db9a94c66476a30e805` PLR--accaglobal|ILA|LPs--gtag conversion--targeting--Ptarmigan — paths `/en/campaigns/accountancy-redefined/audiences/learning-providers.html`
- rule `RL5bf71d99c1044698861b298486c5eb19` Careernavigator rolodex skill level — selectors `.tabs-nav__link `
- rule `RL5d6c2bc10a7f44208b9a3a6d2bb9753e` PLR--accaglobal|STEM|thankyou--Targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/accounting-courses-for-stem-graduates/thank-you.html`
- rule `RL629087e9ea8e4543bb20b08bf61f5f42` PLR--accaglobal|brilliance|thankyou--gtag|meta--conversion--schbang--targeting — paths `/gb/en/study-with-acca/campaigns/accounting-for-brilliance/thank-you.html`
- rule `RL67d8de1bce1240b494500fec8b297a6a` Careernavigator navigator social share — selectors `.social-share-btn`
- rule `RL6d6d8947c3b043c1801c934b04cc515b` EBR--accaglobal|strongps|explore--gtag--conversion--omnicom--targeting copy — paths `/gb/en/campaigns/strong-public-services-start-with-strong-public-finance.html`
- rule `RL6f948c6e757742eeb2c7233a5d69c7e5` EBR--accaglobal|OneStepAhead--DC--VideoPlay--targeting--Ptarmigan-EEMA — paths `/gb/en/cam/acca-one-step-ahead.html` — selectors `#main-content_hubgridblock_7398_hubGridPar_hubblockvideo_3945 > div.content > span > i`
- rule `RL70956f11e34b47169be314b3eb555f61` PLR--accaglobal|ADFBR_Form_Submission--FB--Conversion--WDD — paths `/gb/en/study-with-acca/campaigns/adfbr/thank-you.html`
- rule `RL709d322ed92e4000b5fd18e62378956f` EBR--accaglobal|swaccaformsubmission--gtag--conversion--targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/accounting-courses-for-stem-graduates.html`, `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/accounting-or-finance-graduate.html`, `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/degree-unrelated-to-accountancy.html`, `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/not-going-to-university.html`, `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/career-changers-and-restarters.html` — selectors `#form-button-1905633515`, `#form-button-361069200`, `#form-button-1524334744`, `#form-button-1422116471`, `#form-button-729759342`
- rule `RL72712500702f41419258fc22ba9cd3de` PLR--accaglobal|accgrad|thankyou--Targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/accounting-or-finance-graduate/thank-you.html`
- rule `RL72d5696735cb4059ad8c5ddc5f69cd3e` PLR--accaglobal|strongpublicservices--gtag--targeting--ptarmigan — paths `/*/en/campaigns/strong-public-services-start-with-strong-public-finance.html`
- rule `RL76ba1d1680794f48b5b5418780d8fd79` EBR--accaglobal|strongps|applynow--gtag--conversion--omnicom--targeting — paths `/gb/en/campaigns/strong-public-services-start-with-strong-public-finance.html`
- rule `RL77d2205664c8444a8f2a4014fa52d41a` PLR--accaglobal|ILA|transitiontool--gtag conversion--targeting--Ptarmigan — paths `/future-acca-qualification-transition-tool.html`
- rule `RL782e8f49d0334998a7d3e1c11520c28e` careernavigator homepage grid — paths `/gb/en.html` — selectors `div.home-grid-item`
- rule `RL80dadd4ec57d429c9c92c1a101ba071e` PLR--accaglobal|discoveryourpotential--DC--targeting--Ptarmigan — paths `/.*/en/study-with-acca/discover-your-potential\\.html`
- rule `RL818c2023a40b43c3ae1727d51dd52cfe` EBR--accaglobal|ILA|watchpremier--gtag conversion--targeting--Ptarmigan — paths `/en/campaigns/accountancy-redefined.html` — selectors `#teaser-hero-da0542c884-cta-bb0cca37aa`
- rule `RL828a780349be45a6993f2222228a1e4d` PLR--accaglobal|global passport AQ--gtag conversion--targeting--Creative Junction — paths `/en/study-with-acca/campaigns/global-passport-acca-qualification/thank-you.html`
- rule `RL82f88a42a1b04691b5bbe53d9c33de07` EBR--accaglobal|affiliates|MyACCAbutton--gtag--conversion--omnicom--targeting — selectors `.button--myacca a`
- rule `RL8920429d8532460990a4e548bf052434` PLR--accaglobal|ADFBRdiploma_Form_Submission--FB--Targeting--WDD — paths `/gb/en/study-with-acca/campaigns/adfbr-diploma/thank-you.html`
- rule `RL8c25803ac34a490d9e9ae0ceb800f251` PLR--accaglobal|unrelated|thankyou--Targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/degree-unrelated-to-accountancy/thank-you.html`
- rule `RL8f9697bb138f4a89bad010b26f911255` EBR--accaglobal|StudentsSubs|ContactUs--DC--conversion--targeting--Ptarmigan — paths `/.*/en/student/your-subscription\\.html` — selectors `#main > div.page-main__content-area.grid-container > div > div.main.grid-col.grid-col--9-12-at-screen960.grid-col--10-12-at-screen1200 > div > div.main__right.grid-col.grid-col--5-12-at-screen1000.grid-col--4-12-at-screen1400 > div:nth-child(3) > div.related-panel__button-container.rf-btn-container > a`
- rule `RL8fc11b184c3144b08a75217342d94fe1` Careernavigator navigator social share copy url — selectors `.social-copy-url-btn`
- rule `RL9325676b79ab46508a7d80f85e4df2e0` EBR--accaglobal|IR_Choose|ADFBR--FB|DC--Conversion--Targeting--Ptarmigan — paths `/choose-your-qualification.html` — selectors `#product-card-0b9e51acfd-cta-92467a6f33`
- rule `RL97c05c148c584642aae4cf11abcd58df` EBR--login.ciam--DC|FB--conversion--targeting--Ptarmigan — selectors `#next`
- rule `RL980d34e52cc64983865d2dff22b82cef` PLR--accaglobal|global passport FIA--gtag conversion--targeting--Creative Junction — paths `/en/study-with-acca/campaigns/global-passport-fia/thank-you.html`
- rule `RL98449e604ade4a8f85dc9642727d053f` PLR--accaglobal|IR_Preparation--FB|DC--Targeting--Ptarmigan — paths `/before-you-start-your-application.html`
- rule `RL99a052e74c874c2eb7f690c02f580a99` EBR--accaglobal|grad|apply--gtag--conversion--omnicom--targeting — paths `/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/accounting-or-finance-graduate.html` — selectors `#teaser-text-box-bbcc4cbe6c-cta-961b31749b`
- rule `RL9d650091d31544109e84ad65218a3807` AA - Video Started - Education Hub — selectors `.video-js button.vjs-big-play-button`
- rule `RLa131324dec1d42638aca63f1752993f5` AA - Resource Link Clicks - Education Hub — selectors `a`
- rule `RLa2fff55cf5c74a839e97ceecdfc34add` PLR--accaglobal|global passport FIA--Meta--conversion--targeting--Creative Junction — paths `/en/study-with-acca/campaigns/global-passport-fia/thank-you.html`
- rule `RLa451e7b60a294ec7ace02cff65dc7a6c` EBR--accaglobal|acca-in|book_timeslot--GA4--performance--Schbang — paths `/en/study-with-acca/campaigns/acca-in.html` — selectors `#teaser-outline-f510d7d566-cta-1a49c48cfe > span`
- rule `RLa8568e14f438459388bbb6b96a345c84` PLR--accaglobal|global passport AQ--Meta--conversion--targeting--Creative Junction — paths `/en/study-with-acca/campaigns/global-passport-acca-qualification/thank-you.html`
- rule `RLa99ce0d265b34dc6b7a0a3781e771224` EBR--accaglobal|IR_Triage|Supported---FB|DC--Conversion--Targeting--Ptarmigan — paths `/acca-registration-intro.html` — selectors `#teaser-outline-be884798a3`
- rule `RLaa422ed6d7e6449193b1217f6b17bab4` EBR--accaglobal|StudentsSubs|RenewNow--DC|LI--conversion--targeting — paths `/.*/en/student/your-subscription\\.html`, `/.*/en/student/Your-2024-subscription\\.html` — selectors `#main > div.page-main__content-area.grid-container > div > div.main.grid-col.grid-col--9-12-at-screen960.grid-col--10-12-at-screen1200 > div > div.main__left.grid-col.grid-col--7-12-at-screen1000.grid-col--8-12-at-screen1400 > div > div.related-panel.related-panel--additional-info > div.related-panel__button-container.rf-btn-container > a > span`
- rule `RLad1f2ad9a9544d18932c5069264f7908` PLR--accaglobal|accgrad--gtag--conversion--targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/accounting-or-finance-graduate.html`
- rule `RLaec7a88c3e6d4fc38d1ebbc637143b9c` AA \u2013 IR \u2013 Field Interaction — selectors `#EntityFormView input, #EntityFormView select, #EntityFormView textarea`, `input.fileInput`
- rule `RLb12ae692cb464168ab6c8ec7c8397d1f` PLR--accaglobal|IR_Triage--FB|DC--Targeting--Ptarmigan — paths `/acca-registration-intro.html`
- rule `RLb46abfc296ab40f396b4c630d474e632` PLR--accaglobal|STEM--gtag--conversion--targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/accounting-courses-for-stem-graduates.html`
- rule `RLb632edeb97744ca79fd2d0a4df36b452` EBR--learning.ethics|EPSM login--LI|FB--conversion — selectors `#j_id_1j\\:3\\:loginform\\:loginButton`
- rule `RLb9ac521a6e14442eb59f12ffb1b3d6a3` EBR--accaglobal|brilliance|register--gtag|meta--conversion--schbang--targeting — paths `/gb/en/study-with-acca/campaigns/accounting-for-brilliance.html` — selectors `#teaser-text-box-a0624963d2-cta-0f10994e6d`
- rule `RLbd8e78fcb3e745cd8de3d5ef188ef957` PLR--accaglobal|adfbr--facebook--targeting — paths `/gb/en/study-with-acca/campaigns/adfbr.html`
- rule `RLbef19c6c618844aea291f555d18b710e` EBR--accaglobal|subscribetostayconnected--gtag--conversion--targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/accounting-courses-for-stem-graduates.html`, `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/degree-unrelated-to-accountancy.html`, `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/accounting-or-finance-graduate.html`, `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/not-going-to-university.html`, `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/career-changers-and-restarters.html` — selectors `#teaser-text-box-11af85ff73-cta-41156db422`, `#teaser-text-box-8ccaaa9342-cta-da16453b73`, `#teaser-text-box-bbcc4cbe6c-cta-961b31749b`, `#teaser-text-box-d7f3add17d-cta-88e542c3f4`, `#teaser-text-box-80d1bdb215-cta-1fc08203f1`
- rule `RLbf068f89cbcf4b28ba7ee93d23384294` PLR--accaglobal|swaccahub--DC--pageview--targeting--Ptarmigan-EEMA — paths `/.*/en/study-with-acca\\.html`
- rule `RLbfa487f8afbb46a4a1e3fcb69790c11f` Registration Resumed - sessionStorage.setItem - registrationJourneyType - Continue application button — selectors `#btn_continueApplication`
- rule `RLc2d7a6f93707456e814a797a76455f80` EBR--accaglobal|OneStepAhead--LI--conversion--Ptarmigan — paths `/gb/en/cam/acca-one-step-ahead.html` — selectors `#main > div.content-section.no-padding > div > div > div.col-md-10.content-main.left-border > div:nth-child(2) > div > div > div.columnSplitter.section > div > div > div.col-xs-12.col-sm-6.col-md-8 > div > div.linkList.section > div > ul > li > a`, `#main > div.content-section.no-padding > div > div > div.col-md-10.content-main.left-border > div:nth-child(2) > div > div > div.datePromo.section > div > div > div > div > a`
- rule `RLc2f9c35aec3042c4a89ba7e0481b98c1` AA - Product Card Explore Clicks — paths `/choose-your-qualification.html`, `/apply-for-apprenticeship.html`
- rule `RLc50205c937114d9bb268536d392f1924` PLR--accaglobal|acca-in--Conversion--GA4--Performance--Schbang — paths `/en/study-with-acca/campaigns/acca-in/thank-you.html`
- rule `RLc7b3b88ebc934c53b73e401c4597355e` chatbot exit--performance — selectors `#webchat-close-button`
- rule `RLc918307f05294003bd5ead5d791d63bb` PLR--accaglobal|affiliatesSubs--DC--conversion--targeting--Ptarmigan — paths `/.*/en/affiliates/your-future/your-subscription\\.html`
- rule `RLcb7d47dd81e04bea85e7ca564fb88a57` GoogleAnalytics Staging Only--performance — paths `/gb/en.html`
- rule `RLce353163e4964613bd65ec766226501a` PLR--accaglobal|nouni--gtag--conversion--targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/not-going-to-university.html`
- rule `RLd0d8c5ee5003405789604c653e42f34e` PLR--accaglobal|Applynow--DC--pageview--targeting--Ptarmigan-EEMA — paths `/.*/en/study-with-acca/getting-started/apply-now\\.html`
- rule `RLd1d89e3080914d449b38e2710e5c22b7` EBR--accaglobal|student|MyACCAbutton--gtag--conversion--omnicom--targeting  — selectors `.button--myacca a`
- rule `RLd466484f81574b008a7b856c9d0b252a` PLR--accaglobal|adfbr|thankyou--facebook--conversion--targeting — paths `/gb/en/study-with-acca/campaigns/adfbr/thank-you.html`
- rule `RLd6adf709140b4e69bad92a1fbbd10080` Forms outbound Link — selectors `a[data-clickable-id]`
- rule `RLdb023cb75eb043bfa4b9895c725a3a44` EBR--accaglobal|IR_Choose|FIA--FB|DC--Conversion--Targeting--Ptarmigan — paths `/choose-your-qualification.html` — selectors `#product-card-8e6589b4e2-cta-914fc6b758`
- rule `RLdfaeebf701984586aa5265ddae1462b3` PLR--accaglobal|IR_Apprenticeship--FB|DC--Targeting--Ptarmigan — paths `/apply-for-apprenticeship.html`
- rule `RLe27d02be240648578b9c05be5ff7ee05` EBR--accaglobal|strongps|learn--gtag--conversion--omnicom--targeting — paths `/gb/en/campaigns/strong-public-services-start-with-strong-public-finance.html`
- rule `RLe78130b5db39419185d8a18d75993961` PLR--accaglobal|IR_Choose--FB|DC--Targeting--Ptarmigan — paths `/choose-your-qualification.html`
- rule `RLe791ec8941f74815be5b05d95b7a1968` EBR--accaglobal|IR_Triage|Independent--FB|DC--Conversion--Targeting--Ptarmigan — paths `/acca-registration-intro.html` — selectors `#teaser-outline-ac4818dff7`
- rule `RLe91700919baa4ae68008920f850b0178` EBR--accaglobal|otherbodies|applynow--gtag--conversion--omnicom--targeting  — paths `/gb/en/member/membership/apply-from-other-bodies/uk-bodies.html`
- rule `RLed3b5e5bc10e4fd1a6b21d06c7be8c0d` EBR--accaglobal|IR_Preparation|Choose--FB|DC--Conversion--Targeting--Ptarmigan — paths `/before-you-start-your-application.html` — selectors `#teaser-8803ccef6b-cta-3efb5be793`, `#teaser-mega-cta-740b2ebfc5-cta-9dc56bcbde`
- rule `RLef72060fb3604e5e83fcad70f113844b` PLR--accaglobal|ACCAAdvantage--DC--pageview--Targeting--Ptarmigan-EEMA — paths `/*/en/qualifications/why-acca/university-programme-acca-advantage.html`
- rule `RLefa838127a7545baa47051c149dc74e7` PLR--accaglobal|unrelated--gtag--conversion--targeting--Ptarmigan — paths `/gb/en/study-with-acca/getting-started/plan-your-study-and-exam-journey/degree-unrelated-to-accountancy.html`
- rule `RLf15a2c99b3464452a9901f4dbaff3408` Careernavigator navigator flyout — selectors `button.navigator-item__nav-trigger.navigator-item__nav-trigger--sub`
- rule `RLf7b0a275782b484c918bdd9a42424042` spa: myACCA virtual-page-view — selectors `body`
- rule `RLf8e6e74df5f34075bc9ed9fb7dd716cf` PLR--accaglobal|acca-in--Conversion--LI|AW|Meta--Targeting--Schbang — paths `/en/study-with-acca/campaigns/acca-in/thank-you.html`
- rule `RLf9f870dfdd404afd9e61c12ee30a1431` EBR--accaglobal|other|MyACCAbutton--gtag--conversion--omnicom--targeting — selectors `.button--myacca a`
- rule `RLfcf611b1ac904868b2cc895d5784a7d1` PLR--accaglobal|ILA|qualification--gtag conversion--targeting--Ptarmigan — paths `/en/campaigns/accountancy-redefined/future-acca-qualification.html`
- rule `RLfeb7504a243141c5899e2e45e94dc82f` PLR--accaglobal|IR_Supported--FB|DC--Targeting--Ptarmigan — paths `/support-from-your-organisation.html`
- data element `CJS | CPD Teaser` — selectors `.teaser-hero-cpd .cmp-teaser__description`
- data element `CJS | ciamJourneyState` — selectors `h1`
- data element `Education Hub | Page Name` — selectors `.category-title`, `h2.title`
- data element `CJS | MyACCA Error Type` — selectors `.xrm-attribute-value-encoded.xrm-attribute-value`, `h1`, `h2`
- data element `CJS | loginStatus (accaportal)` — selectors `#navbarContent > ul > li > a`
- data element `CJS | Knowledge base title` — selectors `h1`
- data element `IR | DOM | Error Message (Live)` — selectors `.error-message`, `.field-validation-error`, `.text-danger`, `#ValidationSummaryEntityFormView`, `li a, li`
- data element `IR | DOM | Field Name` — selectors `#ValidationSummaryEntityFormView`, `#mainContent > div.alert.alert-block.alert-danger`
- data element `CJS | Course Name (Product Card)` — selectors `.cmp-teaser__title`
- data element `Login | DOM | Field Error Message` — selectors `#localAccountForm div.error.pageLevel[role=`
- data element `IR | DOM | Payment Amount` — selectors `#totalAmount`
- data element `IR | DOM | Error Message` — selectors `.error-message`, `.field-validation-error`, `.text-danger`, `#ValidationSummaryEntityFormView`, `li a, li`

## Data layer

The source pages expose `adobeDataLayer`, `dataLayer`; keep the same global names.
Adobe Launch rules fire on data-layer pushes; the migrated pages must push the same events: `OneTrustGroupsUpdated` (72) · `Form Submitted` (2) · `Page Load` (2) · `Keyword Searched` (1) · `Form Field Completed` (1) · `Calculator Started` (1) · `Accordion Interactions` (1) · `Calculator Step Encountered` (1) · `Video Played` (1) · `Form Field Errors` (1) · `Progress Marker - 95` (1) · `Progress Marker - 25` (1) · `Enrolment Click` (1) · `Form Completed` (1) · ` OneTrustGroupsUpdated` (1) · `Video Interaction` (1) · `Video Completed` (1) · `Form Step Encountered` (1) · `CTA Link Clicked` (1) · `Registration Completed` (1) · `Calculator Completed` (1) · `Navigation Link Clicked` (1) · `Login Completed` (1) · `Video Started` (1) · `Registration Started` (1) · `Site Search Performed` (1) · `Registration Resumed` (1) · `Video Scrubber Interactions` (1) · `Add to Cart` (1) · `Tab Interactions` (1) · `Video Paused` (1) · `Form Exited` (1) · `Registration Step Encountered` (1) · `Progress Marker - 75` (1) · `Contact Us Banner Impression` (1) · `Search Result Selected` (1) · `Form Started` (1) · `Progress Marker - 50` (1) · `croInteraction` (1).
Data elements read these data-layer paths: `form.formStep`, `product.dateAndTime`, `videoPause.value`, `search.resultTitle`, `course.courseType`, `transaction.currencyCode`, `prodViews.value`, `calculatorStarts.value`, `searchResultSelected.value`, `linkInfo.linkPosition`, `institution.degree`, `product.productId`, `transaction.discountAmount`, `user.age`, `user.accaId`, `courseEnrolments.value`, `videoProgresses50.value`, `page.pageType`, `search.searchMethod`, `user.accaStatus`, `product.cpdId`, `enrolmentClicks.value`, `checkouts.value`, `croInteractionValue`, `form.formName`, `transaction.paymentAmount`, `exemptions`, `videoPlays.value`, `error.errorDetail`, `ctaLinkClicks.value`, `product.effortRequired`, `course.courseName`, `interaction.interactionName`, `search.searchTerm`, `product.accaPrice`, `form.formDetail`, `user.examProgress`, `calculatorCompletes.value`, `search.resultPosition`, `product.eventType`, `search.resultLink`, `form.formField[0].formFieldName`, `videoProgresses95.value`, `product.courseProvider`, `user.cpdStatus`, `transaction.discountCode`, `transaction.purchaseId`, `accordionInteractions.value`, `interaction.interactionContainer`, `user.perStatus`, `user.selectedQualification`, `cartAdds.value`, `search.searchResultsTotal`, `pageViews.value`, `institution.graduationYear`, `transaction.paymentMethod`, `video.interactionSelected`, `product.units`, `product.priceOptional`, `user.id`, `product.priceCurrency`, `logins.value`, `product.courseAccess`, `siteSearch.value`, `video.videoName`, `cartRemoves.value`, `product.productName`, `product.flags`, `user.ethicsStatus`, `croInteractionType`, `checkouts.stepName`, `linkInfo.linkRegion`, `error.errorCode`, `registrationCompleted.value`, `cartViews.value`, `registrationStarts.value`, `form.stepName`, `videoStarts.value`, `videoScrubberInteractions.value`, `product.title`, `form.formField[0].formFieldErrorMessage`, `video.interactionName`, `institution.name`, `search.resultCategory`, `videoProgresses25.value`, `tabInteractions.value`, `transaction.registrationCode`, `linkInfo.linkName`, `linkInfo.linkDestination`, `navigationLinkClicks.value`, `product.courseTopic`, `videoProgresses75.value`, `videoCompletes.value`, `interaction.interactionType`, `product.learningMode`, `user.feesOwed`, `video.playerName`, `user.encryptedId`, `product.price`, `error.errorType`, `product.productCategory`.
Rules in Google Tag Manager were not parsed. Read each library listed in `martech/tags.json` and record its rules and data elements in the contract's `tagNotes`, keyed by tag manager, each citing where it was read (`from`); until then their triggers and events come from the tagging plan.
Ask the owner for the tagging plan (solution design reference): each event, its payload and the interaction that pushes it. With it, add each push in the block that owns the interaction.

- rule `RL01db08e653c84752b8c6a7c42f9387fd` PLR--accaglobal|ILA|students--gtag conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL06006936e2174fcebcf6a855f324ff9c` AA - CPD Keyword Searched — listens for `Keyword Searched`
- rule `RL06ae3c743d20483285d17941102487f8` PLR\u2014accaglobal|byallaccounts--targeting — listens for `OneTrustGroupsUpdated`
- rule `RL0960eb42963441dc8b57d6aaf57962c1` PLR--accaglobal|IR--FB--Base--Targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL09bb6c21965d416d9ef79cc29d5a4a58` PLR--accaglobal|ILA|affiliates--gtag conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL0a55ada6f7334c57b728f2841ec706c2` PLR--accaglobal only--marketing tags--targeting  — listens for `OneTrustGroupsUpdated`
- rule `RL0e0e17fdf5ce48b7bcfaebbe173b6d67` GoogleAnalytics accaglobal.com - performance — listens for `OneTrustGroupsUpdated`
- rule `RL0f4edc10f2f348a298f633a1184bc8eb` PLR--accaglobal|ILA|members--gtag conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL0f60f4a7af0541749ed4a76629a1fd26` PLR--accaglobal|ILA|employers--gtag conversion--targeting--Ptarmigan  — listens for `OneTrustGroupsUpdated`
- rule `RL154186f9ee554526ba4f221e65965d92` PLR--accaglobal|OneStepAhead--DC--pageview--targeting--Ptarmigan-EEMA — listens for `OneTrustGroupsUpdated`
- rule `RL16bf649d696f4060bdcdd27e4057a5b3` AA - Form Field Completed — listens for `Form Field Completed`
- rule `RL1b31b42295d54632ba3710f696e9852e` PLR--accaglobal|changers|thankyou--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL1fa864b0783540cf803bc20947df7ec1` PLR--accaportal--apty--Performance — listens for `OneTrustGroupsUpdated`
- rule `RL2399e0bcbbd842239be624e818130ff1` PLR--accaportal | Light Registration Complete -- targeting — listens for `OneTrustGroupsUpdated`
- rule `RL282fd187898b49adbec180de3d07b038` PLR--accaglobal|global passport AQ|global passport FIA--gtag config--targeting--Creative Junction — listens for `OneTrustGroupsUpdated`
- rule `RL29e77a9fd0c94ba2bc22716067d95917` PLR--accaglobal|StudentsSubs--DC--conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL2a99ab64bbac4f8e88fdc05967c5f528` AA - Calculator Started — listens for `Calculator Started`
- rule `RL2b6296c3b996493086a08286fbdba3a3` AA - Accordion Interactions — listens for `Accordion Interactions`
- rule `RL2f10572ed05445cea018e763aca5bf2f` PLR--accaglobal|seewhatisee--LI--conversion--targeting--INL — listens for `OneTrustGroupsUpdated`
- rule `RL33fbb3073663479d97115186d9fca1f5` AA - Calculator Step Encountered — listens for `Calculator Step Encountered`
- rule `RL36696edf246b4f05b5607c9e78ced0b6` AA - Video Played — listens for `Video Played`
- rule `RL3d33b7a1aa594e649861adccf39fea85` PLR--accaglobal|nouni|thankyou--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL3f31f2f93c744aadac520e2e7c0f58b1` PLR--accaglobal stage--Forsta--Performance — listens for `OneTrustGroupsUpdated`
- rule `RL3f5916a01fa1420f8813d2bb4766a601` PLR\u2014accaglobal|discoveryourpotential|thankyou--lead--targeting — listens for `OneTrustGroupsUpdated`
- rule `RL4342112e0fd44050ac175ec0e8784427` AA - Form Field Errors — listens for `Form Field Errors`
- rule `RL43fe601acdcc4814bc2ade56c08a41bc` AA - Progress Marker - 95 — listens for `Progress Marker - 95`
- rule `RL44d876a725ed4971be447ba24fe80768` AA - Progress Marker - 25 — listens for `Progress Marker - 25`
- rule `RL4a45ef4dac3f4c1db80be24d7ded2a3d` AA - Enrolment Click — listens for `Enrolment Click`
- rule `RL4ae556ac29624284b3e84f2b893aa1de` PLR--accaglobal|acca-x--gtag--conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL4c35319ab3894fe2b72db6636a644d57` PLR--accaglobal|changers--gtag--conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL4ce8a7555ea848f7890b640fdf6eecc3` PLR--accaglobal|brilliance-africa--conversion--schbang--targeting — listens for `OneTrustGroupsUpdated`
- rule `RL4e802f99116144daa393a824bb589d87` GoogleAnalytics All data OneTrustDomains--performance — listens for `OneTrustGroupsUpdated`
- rule `RL4ebe66f08c6747ffac89ba5a8a99acff` PLR--OneTrustDomains--GoogleConsentMode — listens for `OneTrustGroupsUpdated`
- rule `RL4ec7a17967d54129ad7e288e8c7f42c4` PLR--accaglobal only--ContentSquare--performance — listens for `OneTrustGroupsUpdated`
- rule `RL51ebae58a271469f8c3967165288c13f` PLR--accaglobal|ILA|timeline--gtag conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL54a2d00161ee46198b5fbeffbd6eff00` PLR--OneTrust domains--SiteImprove--Performance  — listens for `OneTrustGroupsUpdated`
- rule `RL55cc96afb04f431db071636f79070a28` PLR--accaglobal|EnterAnExam--DC--conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL5ada584d8f894db9a94c66476a30e805` PLR--accaglobal|ILA|LPs--gtag conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL5d6c2bc10a7f44208b9a3a6d2bb9753e` PLR--accaglobal|STEM|thankyou--Targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL624be7b2670c4a01b8b37f7f9780bb2c` AA - Form Completed — listens for `Form Completed`
- rule `RL629087e9ea8e4543bb20b08bf61f5f42` PLR--accaglobal|brilliance|thankyou--gtag|meta--conversion--schbang--targeting — listens for `OneTrustGroupsUpdated`
- rule `RL70956f11e34b47169be314b3eb555f61` PLR--accaglobal|ADFBR_Form_Submission--FB--Conversion--WDD — listens for ` OneTrustGroupsUpdated`
- rule `RL72712500702f41419258fc22ba9cd3de` PLR--accaglobal|accgrad|thankyou--Targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL72d5696735cb4059ad8c5ddc5f69cd3e` PLR--accaglobal|strongpublicservices--gtag--targeting--ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL73e9faf5e20040f2b1daa4652b21788d` AA - Video Interaction — listens for `Video Interaction`
- rule `RL74628c398e484f10bcbb3647b31f27e9` PLR--accaglobal|seewhatisee--LI--targeting--INL — listens for `OneTrustGroupsUpdated`
- rule `RL74ef46b8ab644c4883d4e4cfca430777` AA - Video Completed — listens for `Video Completed`
- rule `RL7672c368505d46eaab963a57d6177852` AA - ILA Form Submitted — listens for `Form Submitted`
- rule `RL76b97c897e0949aa9e0be0303e2b66b5` AA - Form Step Encountered  — listens for `Form Step Encountered`
- rule `RL77d2205664c8444a8f2a4014fa52d41a` PLR--accaglobal|ILA|transitiontool--gtag conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL784fd9f08bc546779633e75dc755ee93` AA - CTA Link Clicks — listens for `CTA Link Clicked`
- rule `RL7ec28a8b6b1a4b9687d5b03cbde0b9bd` PLR--education hub--Forsta--performance — listens for `OneTrustGroupsUpdated`
- rule `RL80dadd4ec57d429c9c92c1a101ba071e` PLR--accaglobal|discoveryourpotential--DC--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL80de4ce6ef8c4bca82822171b976c9e7` AA - Registration Completed — listens for `Registration Completed`
- rule `RL827260244e754d628bd905193a206d79` AA - Calculator Completed — listens for `Calculator Completed`
- rule `RL828a780349be45a6993f2222228a1e4d` PLR--accaglobal|global passport AQ--gtag conversion--targeting--Creative Junction — listens for `OneTrustGroupsUpdated`
- rule `RL8920429d8532460990a4e548bf052434` PLR--accaglobal|ADFBRdiploma_Form_Submission--FB--Targeting--WDD — listens for `OneTrustGroupsUpdated`
- rule `RL8bf9236b21944bf480b037cc122e7ec9` AA - Navigation Link Clicked — listens for `Navigation Link Clicked`
- rule `RL8c25803ac34a490d9e9ae0ceb800f251` PLR--accaglobal|unrelated|thankyou--Targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL91ed41565c2340749dd1e40c7aafdfd1` AA - Product View — listens for `Page Load`
- rule `RL9267430b98a944fabd5bd4c1ace1d1ce` PLR--accaportal | IR | purchase--targeting — listens for `OneTrustGroupsUpdated`
- rule `RL93660baef5d447a39a30c4cf6f44cc47` PLR--accaportal | IR | payment--targeting — listens for `OneTrustGroupsUpdated`
- rule `RL980d34e52cc64983865d2dff22b82cef` PLR--accaglobal|global passport FIA--gtag conversion--targeting--Creative Junction — listens for `OneTrustGroupsUpdated`
- rule `RL98449e604ade4a8f85dc9642727d053f` PLR--accaglobal|IR_Preparation--FB|DC--Targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RL990db882449f49119b0246df3c211e7d` AA - Login Completed — listens for `Login Completed`
- rule `RLa005c5a1b75f4ae69fb2651267fbabb2` AA - Video Started — listens for `Video Started`
- rule `RLa2fff55cf5c74a839e97ceecdfc34add` PLR--accaglobal|global passport FIA--Meta--conversion--targeting--Creative Junction — listens for `OneTrustGroupsUpdated`
- rule `RLa3f7ea1b104a4232b122b2dcede11b06` AA - Registration Started — listens for `Registration Started`
- rule `RLa51abf4a9750411599fa5d3f229527c9` PLR--accaportal | IR | start--targeting — listens for `OneTrustGroupsUpdated`
- rule `RLa64e5dd73d4a4d748df132613ad55ae5` AA - Site Search Performed — listens for `Site Search Performed`
- rule `RLa8568e14f438459388bbb6b96a345c84` PLR--accaglobal|global passport AQ--Meta--conversion--targeting--Creative Junction — listens for `OneTrustGroupsUpdated`
- rule `RLa9aacd72207346ec95eb6209208c09a4` PLR--accaglobal--Forsta--Performance — listens for `OneTrustGroupsUpdated`
- rule `RLad1f2ad9a9544d18932c5069264f7908` PLR--accaglobal|accgrad--gtag--conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RLad774386dd574ec0b23c8ba216f7d5cc` AA - Form Submitted — listens for `Form Submitted`
- rule `RLaf54365ca4474bfcb31409caff8121e0` PLR--OneTrustDomains--global marketing tags--targeting — listens for `OneTrustGroupsUpdated`
- rule `RLb08b35a53be74647bbbe840cde53e536` AA - Registration Resumed — listens for `Registration Resumed`
- rule `RLb12ae692cb464168ab6c8ec7c8397d1f` PLR--accaglobal|IR_Triage--FB|DC--Targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RLb2ce78f34e0b4db7a0ddcc456e3e8dc6` AA - Video Scrubber Interactions — listens for `Video Scrubber Interactions`
- rule `RLb46abfc296ab40f396b4c630d474e632` PLR--accaglobal|STEM--gtag--conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RLb49bbb9436bf437d8c5763dfd68238a6` PLR--accaportal | IR | steps--targeting — listens for `OneTrustGroupsUpdated`
- rule `RLb85ab3f87bb34e709151208567f40826` PLR--accaportal--Forsta--Performance — listens for `OneTrustGroupsUpdated`
- rule `RLbc635589cd2742669fc7b290767be628` AA - Add to Cart — listens for `Add to Cart`
- rule `RLbc788ee463ab47dd94b8652361052ada` PLR--accaportal | IR | order summary--targeting — listens for `OneTrustGroupsUpdated`
- rule `RLbd056944e590417dbd5221f07a66d0eb` AA - Tab Interactions — listens for `Tab Interactions`
- rule `RLbd8e78fcb3e745cd8de3d5ef188ef957` PLR--accaglobal|adfbr--facebook--targeting — listens for `OneTrustGroupsUpdated`
- rule `RLbf068f89cbcf4b28ba7ee93d23384294` PLR--accaglobal|swaccahub--DC--pageview--targeting--Ptarmigan-EEMA — listens for `OneTrustGroupsUpdated`
- rule `RLc50205c937114d9bb268536d392f1924` PLR--accaglobal|acca-in--Conversion--GA4--Performance--Schbang — listens for `OneTrustGroupsUpdated`
- rule `RLc918307f05294003bd5ead5d791d63bb` PLR--accaglobal|affiliatesSubs--DC--conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RLcb7d47dd81e04bea85e7ca564fb88a57` GoogleAnalytics Staging Only--performance — listens for `OneTrustGroupsUpdated`
- rule `RLce353163e4964613bd65ec766226501a` PLR--accaglobal|nouni--gtag--conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RLcfe6fc6565c04240a0d837aaab809ce7` AA - Video Paused — listens for `Video Paused`
- rule `RLd0d8c5ee5003405789604c653e42f34e` PLR--accaglobal|Applynow--DC--pageview--targeting--Ptarmigan-EEMA — listens for `OneTrustGroupsUpdated`
- rule `RLd28181142a994469a56d156dcdd615de` AA - Form Exited — listens for `Form Exited`
- rule `RLd466484f81574b008a7b856c9d0b252a` PLR--accaglobal|adfbr|thankyou--facebook--conversion--targeting — listens for `OneTrustGroupsUpdated`
- rule `RLd6b657877aa845b582a86d31bb14305e` AA - Registration Step Encountered — listens for `Registration Step Encountered`
- rule `RLd85cd113a1724d02bbd535f2bed2439f` AA - Progress Marker - 75 — listens for `Progress Marker - 75`
- rule `RLd9e601adf7ed4560b7ef225084c6c281` AA - Contact Us Banner Impression — listens for `Contact Us Banner Impression`
- rule `RLdaad59bcd32f4349804552b60cc5b3f4` PLR--IR--Facebook--Targeting — listens for `OneTrustGroupsUpdated`
- rule `RLdb971a43233c460e967532f107a20b70` AA - Search Result Selected — listens for `Search Result Selected`
- rule `RLddf6cb8184d349eda04b84a51fc93cae` PLR--accaglobal|acca-in--gtag--targeting--schbang — listens for `OneTrustGroupsUpdated`
- rule `RLdfaeebf701984586aa5265ddae1462b3` PLR--accaglobal|IR_Apprenticeship--FB|DC--Targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RLe78130b5db39419185d8a18d75993961` PLR--accaglobal|IR_Choose--FB|DC--Targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RLe81e92289a524ca2940f0d1ed649d331` AA - Form Started — listens for `Form Started`
- rule `RLef72060fb3604e5e83fcad70f113844b` PLR--accaglobal|ACCAAdvantage--DC--pageview--Targeting--Ptarmigan-EEMA — listens for `OneTrustGroupsUpdated`
- rule `RLefa838127a7545baa47051c149dc74e7` PLR--accaglobal|unrelated--gtag--conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RLf334ed315c0445d380a28448ebb566e8` AA - Progress Marker - 50 — listens for `Progress Marker - 50`
- rule `RLf355a9a494584269a39713850962cd00` AA - Page Load — listens for `Page Load`
- rule `RLf68ebf3731ce42fdb8483713c84d220f` AA - CRO Interactions — listens for `croInteraction`
- rule `RLf8e6e74df5f34075bc9ed9fb7dd716cf` PLR--accaglobal|acca-in--Conversion--LI|AW|Meta--Targeting--Schbang — listens for `OneTrustGroupsUpdated`
- rule `RLfcf611b1ac904868b2cc895d5784a7d1` PLR--accaglobal|ILA|qualification--gtag conversion--targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RLfeb7504a243141c5899e2e45e94dc82f` PLR--accaglobal|IR_Supported--FB|DC--Targeting--Ptarmigan — listens for `OneTrustGroupsUpdated`
- rule `RLfed7bfc638de4f67bd9f0de1cc915255` PLR--accaportal|lightreg--clear cookie — listens for `OneTrustGroupsUpdated`

## Personalization (Target)

Target runs on at.js (Launch extension `adobe-target-v2`). Launch loads late on the migrated site, so above-the-fold activities apply late or flicker. `aem-martech` renders Target only through the Web SDK: moving the activities to the Web SDK is an owner project.
`target` stays off until then.

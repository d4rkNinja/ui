# Component coverage

Each component links to its live page. The treatment column identifies the component-specific design decision. The states column lists the live specimens, including static examples. Build checks cover all named exports and CSS token references. Layout checks cover widths of 320, 375, 480, 768, 1024, 1440 and 1920 CSS pixels and independent parent widths of 260, 340 and 480 pixels.

Visual review includes both appearances with screenshot regression checks at 375 and 1440 pixels. Accessibility checks use axe WCAG 2.0 and 2.1 A and AA tags at 320 and 1440 pixels alongside keyboard and reduced-motion checks. These checks do not certify assistive technology compatibility. Tests exercise interactions or verify rendered semantics for static specimens.

| Component                                                           | Built | Treatment                                                | Tokens | Visual | States and variants                                   | Light and dark | Layout | A11y | Tests |
| ------------------------------------------------------------------- | ----- | -------------------------------------------------------- | ------ | ------ | ----------------------------------------------------- | -------------- | ------ | ---- | ----- |
| [Accordion](http://localhost:4000/artifact#accordion)               | ✓     | Numbered chapter rules and rotating index mark           | ✓      | ✓      | First open, Collapsed                                 | ✓              | ✓      | ✓    | ✓     |
| [Alert](http://localhost:4000/artifact#alert)                       | ✓     | Status name, icon and a single keyed edge                | ✓      | ✓      | Status, Attention                                     | ✓              | ✓      | ✓    | ✓     |
| [Alert Dialog](http://localhost:4000/artifact#alert-dialog)         | ✓     | Discard warning with a separate cancel action            | ✓      | ✓      | Discard, Archive                                      | ✓              | ✓      | ✓    | ✓     |
| [Aspect Ratio](http://localhost:4000/artifact#aspect-ratio)         | ✓     | Cropped halftone with physical output dimensions         | ✓      | ✓      | Landscape, Portrait                                   | ✓              | ✓      | ✓    | ✓     |
| [Attachment](http://localhost:4000/artifact#attachment)             | ✓     | File index, type stamp and removable record              | ✓      | ✓      | File set, Single                                      | ✓              | ✓      | ✓    | ✓     |
| [Avatar](http://localhost:4000/artifact#avatar)                     | ✓     | Engraved geometric initials and photo crop               | ✓      | ✓      | Contributors, Sizes, Photo                            | ✓              | ✓      | ✓    | ✓     |
| [Badge](http://localhost:4000/artifact#badge)                       | ✓     | Edition, identity and count stamps                       | ✓      | ✓      | Register, Count                                       | ✓              | ✓      | ✓    | ✓     |
| [Breadcrumb](http://localhost:4000/artifact#breadcrumb)             | ✓     | Numbered register and inline slash path                  | ✓      | ✓      | Stepped, Inline                                       | ✓              | ✓      | ✓    | ✓     |
| [Bubble](http://localhost:4000/artifact#bubble)                     | ✓     | Margin rules separate speakers and corrections           | ✓      | ✓      | Exchange, Correction, Quiet                           | ✓              | ✓      | ✓    | ✓     |
| [Button](http://localhost:4000/artifact#button)                     | ✓     | Plain ink field, text press and pending spinner           | ✓      | ✓      | Actions, Sizes, Busy, Disabled                        | ✓              | ✓      | ✓    | ✓     |
| [Button Group](http://localhost:4000/artifact#button-group)         | ✓     | Grouped actions with shared spacing                      | ✓      | ✓      | Horizontal, Vertical                                  | ✓              | ✓      | ✓    | ✓     |
| [Calendar](http://localhost:4000/artifact#calendar)                 | ✓     | Pigment range strip and type-led month navigation        | ✓      | ✓      | Range, Unmarked, Popover                              | ✓              | ✓      | ✓    | ✓     |
| [Card](http://localhost:4000/artifact#card)                         | ✓     | Halftone contour plate with collection metadata          | ✓      | ✓      | Collection, Identity, Feature, Editorial, Information | ✓              | ✓      | ✓    | ✓     |
| [Carousel](http://localhost:4000/artifact#carousel)                 | ✓     | Sequential plate numbers and indexed arrows              | ✓      | ✓      | Loop, Finite                                          | ✓              | ✓      | ✓    | ✓     |
| [Chart](http://localhost:4000/artifact#chart)                       | ✓     | Graduated screen under the series and precise readings   | ✓      | ✓      | Area, Comparison, Single, Empty                       | ✓              | ✓      | ✓    | ✓     |
| [Checkbox](http://localhost:4000/artifact#checkbox)                 | ✓     | Ink square with cutout check and mixed bar               | ✓      | ✓      | Mixed, Disabled                                       | ✓              | ✓      | ✓    | ✓     |
| [Code Block](http://localhost:4000/artifact#code-block)             | ✓     | Language strip, numbered lines and copy feedback         | ✓      | ✓      | CSS, TypeScript                                       | ✓              | ✓      | ✓    | ✓     |
| [Collapsible](http://localhost:4000/artifact#collapsible)           | ✓     | Disclosure angle on a ruled note                         | ✓      | ✓      | Closed, Open, Disabled                                | ✓              | ✓      | ✓    | ✓     |
| [Combobox](http://localhost:4000/artifact#combobox)                 | ✓     | Searchable ink register with selected value              | ✓      | ✓      | Search, Small, Large, Read only, Disabled             | ✓              | ✓      | ✓    | ✓     |
| [Command](http://localhost:4000/artifact#command)                   | ✓     | Grouped action index with keyboard legend                | ✓      | ✓      | Search, Empty                                         | ✓              | ✓      | ✓    | ✓     |
| [Context Menu](http://localhost:4000/artifact#context-menu)         | ✓     | Plain trigger with anchored action list              | ✓      | ✓      | Proof, Mark                                           | ✓              | ✓      | ✓    | ✓     |
| [Dialog](http://localhost:4000/artifact#dialog)                     | ✓     | Bounded edit sheet with a status line                    | ✓      | ✓      | Form, Preview                                         | ✓              | ✓      | ✓    | ✓     |
| [Direction](http://localhost:4000/artifact#direction)               | ✓     | Mirrored typesetting and logical inline spacing          | ✓      | ✓      | Left to right, Right to left                          | ✓              | ✓      | ✓    | ✓     |
| [Drawer](http://localhost:4000/artifact#drawer)                     | ✓     | Grip, ruled title, scrollable settings and fixed actions | ✓      | ✓      | Format, Marks                                         | ✓              | ✓      | ✓    | ✓     |
| [Dropdown Menu](http://localhost:4000/artifact#dropdown-menu)       | ✓     | Text actions with selection feedback                  | ✓      | ✓      | Label, Icon                                           | ✓              | ✓      | ✓    | ✓     |
| [Empty](http://localhost:4000/artifact#empty)                       | ✓     | Vacant plate and print failure warning                   | ✓      | ✓      | Archive, Error                                        | ✓              | ✓      | ✓    | ✓     |
| [Field](http://localhost:4000/artifact#field)                       | ✓     | Shared legend and field instructions                     | ✓      | ✓      | Options, Disabled                                     | ✓              | ✓      | ✓    | ✓     |
| [Form](http://localhost:4000/artifact#form)                         | ✓     | Folio header, grouped choices and validation             | ✓      | ✓      | Request, Notes                                        | ✓              | ✓      | ✓    | ✓     |
| [Hover Card](http://localhost:4000/artifact#hover-card)             | ✓     | Contributor engraving and role details                   | ✓      | ✓      | Research, Print                                       | ✓              | ✓      | ✓    | ✓     |
| [Input](http://localhost:4000/artifact#input)                       | ✓     | Soft field with focus feedback and password reveal        | ✓      | ✓      | Contact, Small, Large, Locked, Error                  | ✓              | ✓      | ✓    | ✓     |
| [Input Group](http://localhost:4000/artifact#input-group)           | ✓     | Unit suffixes and identifier prefix                      | ✓      | ✓      | Identifier, Price, Small                              | ✓              | ✓      | ✓    | ✓     |
| [Input OTP](http://localhost:4000/artifact#input-otp)               | ✓     | Grouped digit cells and active feedback                  | ✓      | ✓      | Six digits, Four digits, Disabled                     | ✓              | ✓      | ✓    | ✓     |
| [Item](http://localhost:4000/artifact#item)                         | ✓     | Numbered records with aligned actions                    | ✓      | ✓      | Regular, Compact                                      | ✓              | ✓      | ✓    | ✓     |
| [Kbd](http://localhost:4000/artifact#kbd)                           | ✓     | Keycap baseline and reversed ink treatment               | ✓      | ✓      | Paper, Ink, Small, Large                              | ✓              | ✓      | ✓    | ✓     |
| [Label](http://localhost:4000/artifact#label)                       | ✓     | Required or optional marginal annotation                 | ✓      | ✓      | Optional, Required                                    | ✓              | ✓      | ✓    | ✓     |
| [Marker](http://localhost:4000/artifact#marker)                     | ✓     | Section index with registration rules                    | ✓      | ✓      | Divider, Border                                       | ✓              | ✓      | ✓    | ✓     |
| [Menubar](http://localhost:4000/artifact#menubar)                   | ✓     | Compact edition commands with a tinted active state           | ✓      | ✓      | Workspace, Compact                                    | ✓              | ✓      | ✓    | ✓     |
| [Message](http://localhost:4000/artifact#message)                   | ✓     | Author line, time and file metadata                      | ✓      | ✓      | Text, File                                            | ✓              | ✓      | ✓    | ✓     |
| [Message Scroller](http://localhost:4000/artifact#message-scroller) | ✓     | Transcript window and jump to latest action              | ✓      | ✓      | Log, Composer                                         | ✓              | ✓      | ✓    | ✓     |
| [Native Select](http://localhost:4000/artifact#native-select)       | ✓     | Native picker with a compact label                       | ✓      | ✓      | Standard, Small, Large, Disabled                      | ✓              | ✓      | ✓    | ✓     |
| [Navigation Menu](http://localhost:4000/artifact#navigation-menu)   | ✓     | Numbered chapter list with submenu counts                | ✓      | ✓      | Directory, Small, Large                               | ✓              | ✓      | ✓    | ✓     |
| [Pagination](http://localhost:4000/artifact#pagination)             | ✓     | Page numbers with a selected state                      | ✓      | ✓      | Sequence, Single                                      | ✓              | ✓      | ✓    | ✓     |
| [Popover](http://localhost:4000/artifact#popover)                   | ✓     | Bounded specification sheet aligned to its trigger       | ✓      | ✓      | Details, Icon                                         | ✓              | ✓      | ✓    | ✓     |
| [Progress](http://localhost:4000/artifact#progress)                 | ✓     | Continuous fill and completion readout                   | ✓      | ✓      | Run, Indeterminate, Complete                          | ✓              | ✓      | ✓    | ✓     |
| [Questionnaire](http://localhost:4000/artifact#questionnaire)       | ✓     | Large prompt, numbered step and divided options          | ✓      | ✓      | Print order, Single                                   | ✓              | ✓      | ✓    | ✓     |
| [Radio Group](http://localhost:4000/artifact#radio-group)           | ✓     | Concentric selection ring with central mark              | ✓      | ✓      | Resolution, Restricted, Disabled                      | ✓              | ✓      | ✓    | ✓     |
| [Resizable](http://localhost:4000/artifact#resizable)               | ✓     | Perforated grip separating two prints                    | ✓      | ✓      | Register, Compare                                     | ✓              | ✓      | ✓    | ✓     |
| [Scroll Area](http://localhost:4000/artifact#scroll-area)           | ✓     | Ink thumb with coral leading edge                        | ✓      | ✓      | Proofs, Contributors                                  | ✓              | ✓      | ✓    | ✓     |
| [Select](http://localhost:4000/artifact#select)                     | ✓     | Named ink index with disabled entries                    | ✓      | ✓      | Register, Small, Large, Disabled                      | ✓              | ✓      | ✓    | ✓     |
| [Separator](http://localhost:4000/artifact#separator)               | ✓     | Registration rule and perforated vertical cut            | ✓      | ✓      | Horizontal, Vertical                                  | ✓              | ✓      | ✓    | ✓     |
| [Sheet](http://localhost:4000/artifact#sheet)                       | ✓     | Edge-bound plate inspector                               | ✓      | ✓      | Plate, Index                                          | ✓              | ✓      | ✓    | ✓     |
| [Sidebar](http://localhost:4000/artifact#sidebar)                   | ✓     | Active row, count annotations and compact icons         | ✓      | ✓      | Expanded, Compact                                     | ✓              | ✓      | ✓    | ✓     |
| [Skeleton](http://localhost:4000/artifact#skeleton)                 | ✓     | Cutout line silhouettes and density mask                 | ✓      | ✓      | Text, Plate, Line                                     | ✓              | ✓      | ✓    | ✓     |
| [Slider](http://localhost:4000/artifact#slider)                     | ✓     | Screen density, stepped stops and calibrated thumb       | ✓      | ✓      | Signal, Range, Continuous, Stepped, Disabled          | ✓              | ✓      | ✓    | ✓     |
| [Sonner](http://localhost:4000/artifact#sonner)                     | ✓     | Transient proof status with matching semantic ink        | ✓      | ✓      | Success, Warning                                      | ✓              | ✓      | ✓    | ✓     |
| [Spinner](http://localhost:4000/artifact#spinner)                   | ✓     | Rotating optical segments                                | ✓      | ✓      | Processing, Inline                                    | ✓              | ✓      | ✓    | ✓     |
| [Switch](http://localhost:4000/artifact#switch)                     | ✓     | Sliding ON and OFF lettering                             | ✓      | ✓      | Monitor, Locked                                       | ✓              | ✓      | ✓    | ✓     |
| [Table](http://localhost:4000/artifact#table)                       | ✓     | Indexed rows, sortable usage bars and page selection     | ✓      | ✓      | Register, Short, Empty                                | ✓              | ✓      | ✓    | ✓     |
| [Tabs](http://localhost:4000/artifact#tabs)                         | ✓     | Edition tabs with an active rule                         | ✓      | ✓      | Production, Edition                                   | ✓              | ✓      | ✓    | ✓     |
| [Textarea](http://localhost:4000/artifact#textarea)                 | ✓     | Multiline field with character count                     | ✓      | ✓      | Notes, Read only, Disabled                            | ✓              | ✓      | ✓    | ✓     |
| [Toast](http://localhost:4000/artifact#toast)                       | ✓     | Status edge, close action and announcement               | ✓      | ✓      | Success, Warning                                      | ✓              | ✓      | ✓    | ✓     |
| [Toggle](http://localhost:4000/artifact#toggle)                     | ✓     | Tinted background for pressed state             | ✓      | ✓      | Grid, Independent, Sizes, Disabled                    | ✓              | ✓      | ✓    | ✓     |
| [Toggle Group](http://localhost:4000/artifact#toggle-group)         | ✓     | Ink interval strip with active pigment edge              | ✓      | ✓      | Interval, Restricted, Disabled                        | ✓              | ✓      | ✓    | ✓     |
| [Tooltip](http://localhost:4000/artifact#tooltip)                   | ✓     | Reversed micro-label on a bounded slip                   | ✓      | ✓      | Label, Icon                                           | ✓              | ✓      | ✓    | ✓     |
| [Trace](http://localhost:4000/artifact#trace)                       | ✓     | Elapsed time columns and proportional marks              | ✓      | ✓      | Sequence, Single, Empty                               | ✓              | ✓      | ✓    | ✓     |

## Advanced and print components

Each link includes a responsive preview, usage and accessibility notes.

- [Expandable Screen](http://localhost:4000/artifact#expandable-screen)
- [Filter Bar](http://localhost:4000/artifact#filter-bar)
- [Grouped Table](http://localhost:4000/artifact#grouped-table)
- [Tree Picker](http://localhost:4000/artifact#tree-picker)
- [Blog Grid](http://localhost:4000/artifact#blog-grid)
- [Data Table](http://localhost:4000/artifact#data-table)
- [Tree Table](http://localhost:4000/artifact#tree-table)
- [Tree View](http://localhost:4000/artifact#tree-view)
- [Virtualized List](http://localhost:4000/artifact#virtualized-list)
- [Filter Builder](http://localhost:4000/artifact#filter-builder)
- [Search Toolbar](http://localhost:4000/artifact#search-toolbar)
- [Activity Feed](http://localhost:4000/artifact#activity-feed)
- [Timeline](http://localhost:4000/artifact#timeline)
- [Metric Card](http://localhost:4000/artifact#metric-card)
- [Comparison Table](http://localhost:4000/artifact#comparison-table)
- [Property Inspector](http://localhost:4000/artifact#property-inspector)
- [Description List](http://localhost:4000/artifact#description-list)
- [Key Value Panel](http://localhost:4000/artifact#key-value-panel)
- [Heatmap](http://localhost:4000/artifact#heatmap)
- [Sparkline](http://localhost:4000/artifact#sparkline)
- [Microchart](http://localhost:4000/artifact#microchart)
- [Multi Select](http://localhost:4000/artifact#multi-select)
- [Tag Input](http://localhost:4000/artifact#tag-input)
- [Number Input](http://localhost:4000/artifact#number-input)
- [Currency Input](http://localhost:4000/artifact#currency-input)
- [Password Input](http://localhost:4000/artifact#password-input)
- [Color Picker](http://localhost:4000/artifact#color-picker)
- [Date Time Range Picker](http://localhost:4000/artifact#date-time-range-picker)
- [File Upload](http://localhost:4000/artifact#file-upload)
- [Stepper](http://localhost:4000/artifact#stepper)
- [Multi Step Form](http://localhost:4000/artifact#multi-step-form)
- [Country Selector](http://localhost:4000/artifact#country-selector)
- [Dynamic Form Builder](http://localhost:4000/artifact#dynamic-form-builder)
- [Inline Editable](http://localhost:4000/artifact#inline-editable)
- [Rating](http://localhost:4000/artifact#rating)
- [Graphic Identity Card](http://localhost:4000/artifact#graphic-identity-card)
- [Specimen Card](http://localhost:4000/artifact#specimen-card)
- [Technical Information Card](http://localhost:4000/artifact#technical-information-card)
- [Halftone Image](http://localhost:4000/artifact#halftone-image)
- [Halftone Portrait](http://localhost:4000/artifact#halftone-portrait)
- [Dithered Image](http://localhost:4000/artifact#dithered-image)
- [Micrographic Status](http://localhost:4000/artifact#micrographic-status)
- [Segmented Measurement](http://localhost:4000/artifact#segmented-measurement)
- [Artifact Ticket](http://localhost:4000/artifact#artifact-ticket)
- [Artifact Pass](http://localhost:4000/artifact#artifact-pass)
- [Dot Matrix](http://localhost:4000/artifact#dot-matrix)
- [Graphic Progress](http://localhost:4000/artifact#graphic-progress)
- [Pigment Label](http://localhost:4000/artifact#pigment-label)
- [Editorial Empty](http://localhost:4000/artifact#editorial-empty)
- [Abstract Loader](http://localhost:4000/artifact#abstract-loader)
- [Application Shell](http://localhost:4000/artifact#application-shell)
- [Responsive Sidebar](http://localhost:4000/artifact#responsive-sidebar)
- [Mobile Navigation](http://localhost:4000/artifact#mobile-navigation)
- [Floating Action Toolbar](http://localhost:4000/artifact#floating-action-toolbar)
- [Split View](http://localhost:4000/artifact#split-view)
- [Master Detail](http://localhost:4000/artifact#master-detail)
- [Dock Navigation](http://localhost:4000/artifact#dock-navigation)
- [Status Bar](http://localhost:4000/artifact#status-bar)
- [Settings Layout](http://localhost:4000/artifact#settings-layout)
- [Notification Center](http://localhost:4000/artifact#notification-center)
- [Command Center](http://localhost:4000/artifact#command-center)
- [Dashboard Grid](http://localhost:4000/artifact#dashboard-grid)
- [Kanban Board](http://localhost:4000/artifact#kanban-board)
- [File Explorer](http://localhost:4000/artifact#file-explorer)

## Interactions

- [Empty State](http://localhost:4000/artifact#empty-state)
- [Card Stack](http://localhost:4000/artifact#card-stack)
- [Image Compare](http://localhost:4000/artifact#image-compare)
- [Hold To Confirm](http://localhost:4000/artifact#hold-to-confirm)
- [Swipe Actions](http://localhost:4000/artifact#swipe-actions)
- [Copy Button](http://localhost:4000/artifact#copy-button)
- [Expandable Search](http://localhost:4000/artifact#expandable-search)
- [Ruler Slider](http://localhost:4000/artifact#ruler-slider)
- [Animated Counter](http://localhost:4000/artifact#animated-counter)
- [Gauge](http://localhost:4000/artifact#gauge)
- [Reaction Bar](http://localhost:4000/artifact#reaction-bar)
- [Onboarding Checklist](http://localhost:4000/artifact#onboarding-checklist)

## Motion lab, blocks and screens

- [Availability Slots](http://localhost:4000/artifact#availability-slots)
- [Booking Form](http://localhost:4000/artifact#booking-form)
- [Brush Chart](http://localhost:4000/artifact#brush-chart)
- [Channel Breakdown](http://localhost:4000/artifact#channel-breakdown)
- [Contour Field](http://localhost:4000/artifact#contour-field)
- [Conversation Panel](http://localhost:4000/artifact#conversation-panel)
- [Cover Flow](http://localhost:4000/artifact#cover-flow)
- [Daily Agenda](http://localhost:4000/artifact#daily-agenda)
- [Date Reel](http://localhost:4000/artifact#date-reel)
- [Delivery Tracker](http://localhost:4000/artifact#delivery-tracker)
- [Dispatch Inbox](http://localhost:4000/artifact#dispatch-inbox)
- [Donut Chart](http://localhost:4000/artifact#donut-chart)
- [Edition Analytics](http://localhost:4000/artifact#edition-analytics)
- [Edition Configurator](http://localhost:4000/artifact#edition-configurator)
- [Edition Proof](http://localhost:4000/artifact#edition-proof)
- [Edition Shop](http://localhost:4000/artifact#edition-shop)
- [Order Summary](http://localhost:4000/artifact#order-summary)
- [Paper Swatches](http://localhost:4000/artifact#paper-swatches)
- [Period Explorer](http://localhost:4000/artifact#period-explorer)
- [Press Room](http://localhost:4000/artifact#press-room)
- [Print Loupe](http://localhost:4000/artifact#print-loupe)
- [Print Mixer](http://localhost:4000/artifact#print-mixer)
- [Priority Picker](http://localhost:4000/artifact#priority-picker)
- [Quantity Stepper](http://localhost:4000/artifact#quantity-stepper)
- [Reorderable List](http://localhost:4000/artifact#reorderable-list)
- [Reply Composer](http://localhost:4000/artifact#reply-composer)
- [Resolution Toggle](http://localhost:4000/artifact#resolution-toggle)
- [Signature Pad](http://localhost:4000/artifact#signature-pad)
- [Slope Chart](http://localhost:4000/artifact#slope-chart)
- [Studio Calendar](http://localhost:4000/artifact#studio-calendar)
- [Time Dial](http://localhost:4000/artifact#time-dial)
- [Triage Queue](http://localhost:4000/artifact#triage-queue)
- [Waffle Chart](http://localhost:4000/artifact#waffle-chart)

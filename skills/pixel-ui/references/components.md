# Component choices

Use the public names below from the Artifact barrel. Parentheses give aliases where useful. For exact required props, check the named module and the corresponding live example in [usage.ts](https://github.com/d4rkNinja/ui/blob/main/apps/v4/components/artifact/usage.ts). A gallery caption can differ from the export name.

## Actions, forms and feedback

| Task | Choose |
| --- | --- |
| Submit, cancel or expose a secondary action | Button with solid, quiet, danger, text or icon kind. Use busy during submission. ButtonGroup joins related actions. ActionText and ActionContent provide custom label feedback. |
| Edit text | Entry (Input) for one line, Paper (Textarea) for long text, InputGroup for attached units, PasswordInput for a secret, Passcode (InputOTP) for codes. Use Label, Field and Form for annotation, grouping and submission. |
| Pick one value | Radios (RadioGroup) for visible alternatives, NativeSelect for platform behavior, Directory (Select) for a styled list, Finder (Combobox) for filtering, CountrySelector for countries. |
| Choose several values | Tick (Checkbox) for independent choices or mixed selection, MultiSelect for predefined values, TagInput for free text. |
| Change state | Lever (Switch) for an immediate setting, Toggle for a pressed tool, Segments (ToggleGroup) for related modes. Use IndexTabs (Tabs) when switching content panels. |
| Set a quantity | NumberInput for precision, CurrencyInput for money, Scale (Slider) for approximate values, RulerSlider for a marked range, Rating for a score. |
| Schedule or attach | Calendar for inline browsing, DatePicker for one date, DateTimeRangePicker for two endpoints, ColorPicker for pigment, FileUpload for files. |
| Edit in place or across steps | InlineEditable for one value, Stepper for stage progress, MultiStepForm for a guided flow, DynamicFormBuilder for configurable fields, Questionnaire for a response form. |
| Show pending work | Skeleton when layout is known, Spinner when duration is unknown, Meter (Progress) for measured completion, AbstractLoader or GraphicProgress for illustrated feedback. |

See controls.tsx, forms.tsx and advanced-forms.tsx.

## Overlays, navigation and workspace

| Task | Choose |
| --- | --- |
| Inspect or edit a record | Sheet for an edge inspector, Tray (Drawer) for a draggable bottom panel, Overlay (Dialog) for focused input, Confirm (AlertDialog) for a consequential decision. |
| Explain or preview | Hint (Tooltip) for a short label, Annotation (Popover) for anchored content, Profile (HoverCard) for an optional preview, Portrait (Avatar) for identity. Keep essential actions keyboard accessible. |
| Expose commands | ActionMenu (DropdownMenu) for a trigger, ContextActions (ContextMenu) for secondary click, ActionBar (Menubar) for a command strip, Menus for grouped commands, Palette (Command) for searchable actions. |
| Report a result | Notice (Alert) for persistent status, Notifications (Toast) for transient messages, Sonner with notify for programmatic toasts, NotificationCenter for history. |
| Organize content | Collapsible for one disclosure, Chapters (Accordion) for several, Slides (Carousel) for sequential items, Split (Resizable) for adjustable panes, Scroll (ScrollArea) for a bounded region. |
| Navigate | Breadcrumb for hierarchy, Navigation for grouped destinations, Sidebar for a compact rail, ResponsiveSidebar for changing widths, MobileNavigation for small viewports, DockNavigation for frequent destinations. |
| Compose an app | ApplicationShell for the frame, DashboardGrid for widgets, SplitView for adjacent panes, MasterDetail for selection and inspection, SettingsLayout for preferences. |
| Organize work | CommandCenter for workspace commands, FloatingActionToolbar for contextual tools, StatusBar for ongoing state, KanbanBoard for stages, FileExplorer for folders. |

See surfaces.tsx, layers.tsx and workspace.tsx. Supply a single focusable trigger that forwards props and refs when a primitive uses asChild.

## Data and charts

| Task | Choose |
| --- | --- |
| Browse rows | Ledger for simple tabular data, DataTable for sorting and row actions, TreeTable for nested rows, TreeView for hierarchy without columns, VirtualizedList for long flat lists. Provide stable row IDs. |
| Locate records | SearchToolbar for queries, FilterBuilder with matchesFilter for structured conditions, Pagination for pages, ExpandableSearch when space is tight. |
| Inspect details | DescriptionList for labeled facts, KeyValuePanel for a compact summary, PropertyInspector for attributes, ComparisonTable for multiple records. |
| Track history | Timeline for milestones, ActivityFeed for recent events, Trace for execution details. |
| Show metrics | MetricCard for a KPI, Sparkline for inline direction, Microchart for small comparisons, Trend or Analytics for a larger summary, Heatmap for intensity. Use Gauge for a bounded reading and AnimatedCounter for changing totals. |
| Explore distributions | BrushChart for selecting an interval, DonutChart for shares, WaffleChart for countable proportions, SlopeChart for two points in time, PeriodExplorer for date comparisons, ChannelBreakdown for contribution, EditionAnalytics for a full dashboard. |

See data.tsx, advanced-data.tsx and insights.tsx. Test table, compact and narrow layouts with realistic long labels.

## Content and interactions

- **cards.tsx** — Collection for grouped items, Signal for volume and live controls, Identity for a profile, Feature for a highlight, Editorial for long-form content, Stamp for a tag, Blank for an empty card.
- **records.tsx and documents.tsx** — Information for facts, CodeBlock for code, Comparison for paired content, Attachment for a file, Message or Bubble for a single entry, Thread or MessageScroller for conversation history. Item is a list row, Kbd a shortcut, Marker an annotation, Direction an RTL or LTR wrapper, Separator a divider and RemoveRecord a removal action.
- **interactions.tsx** — EmptyState for a recoverable empty result, CopyButton for clipboard feedback, HoldToConfirm for deliberate activation, SwipeActions for touch shortcuts, ImageCompare for before and after, CardStack for sequential review, ReactionBar for responses and OnboardingChecklist for setup. Provide an accessible alternative to pointer-only gestures.
- **plates.tsx, graphics.tsx and impressions.tsx** — AspectRatio reserves media space. Print, Wave, Screen, Colophon, Orbit and Signature supply graphic elements. HalftoneImage, HalftonePortrait and DitheredImage stylize media. Use MicrographicStatus, DotMatrix, SegmentedMeasurement or PigmentLabel for visual indicators. GraphicIdentityCard, SpecimenCard and TechnicalInformationCard present designed records. ArtifactTicket and ArtifactPass represent admission. EditorialEmpty fills an editorial placeholder.

## Specialized screens

Start with a screen for a complete example or choose its parts for a smaller feature. Replace demo data and connect persistence explicitly.

| Module | Screen | Parts |
| --- | --- | --- |
| press.tsx | PressRoom for print production | ContourField and PrintMixer for artwork, CoverFlow and ReorderableList for browsing and ordering, SignaturePad and EditionProof for approval |
| editions.tsx | EditionShop for commerce | PaperSwatches, PrintLoupe and EditionConfigurator for product choices, QuantityStepper and OrderSummary for checkout, DeliveryTracker for fulfillment |
| schedule.tsx | StudioCalendar for booking | DateReel and TimeDial for navigation, AvailabilitySlots and BookingForm for reservations, DailyAgenda for the day's work |
| dispatch.tsx | DispatchInbox for support | TriageQueue for selection, PriorityPicker and ResolutionToggle for status, ConversationPanel and ReplyComposer for responses |

// The live and generated references share the same catalogue names.
/** @type {Record<string, string[]>} */
const guidance = {
  "Abstract Loader": [
    "Name the pending operation and remove the loader on success or failure so its announcement stays accurate.",
    "Avoid inventing a completion percentage when the amount of remaining work is unknown.",
  ],
  Accordion: [
    "Use a short descriptive heading for each chapter so the closed list works as an index.",
    "Avoid separating instructions that must be read together into mutually exclusive panels.",
  ],
  "Activity Feed": [
    "Order events by recency before applying the initial limit so the newest changes appear first.",
    "Avoid replacing earlier events as new records arrive because readers may be reviewing the history.",
  ],
  Alert: [
    "Use an error tone for a failed operation and describe how to recover so the announcement is actionable.",
    "Avoid announcing ordinary progress as an error because urgent updates interrupt screen reader users.",
  ],
  "Alert Dialog": [
    "Name the consequence in the title and perform the change in onConfirm so Cancel leaves the draft untouched.",
    "Avoid opening a confirmation for routine navigation because it interrupts work without preventing loss.",
  ],
  "Animated Counter": [
    "Supply the final formatted value as one accessible reading so changing digits remain intelligible.",
    "Avoid live announcements for every rolling digit because intermediate numbers are animation frames.",
  ],
  "Application Shell": [
    "Share one active section between sidebar and mobile navigation so resizing preserves the current view.",
    "Avoid storing separate copies of section totals in each layout because moving an item can leave one count stale.",
  ],
  "Artifact Pass": [
    "Show the holder, allowed area and expiry together so someone inspecting the pass can check its scope.",
    "Avoid granting access based on the displayed pass alone because the artwork cannot verify authorization.",
  ],
  "Artifact Ticket": [
    "Keep event time, seat and booking reference together so a visitor can find the correct admission record.",
    "Avoid converting a reference to a number because that can strip leading zeros from the booking code.",
  ],
  "Aspect Ratio": [
    "Calculate ratio as width divided by height and update the caption from the same dimensions.",
    "Avoid stretching the image to fit a different format because this distorts the print preview.",
  ],
  Attachment: [
    "Pass the original filename and byte count so the displayed extension and binary size are accurate.",
    "Avoid passing a preconverted kilobyte count because the formatter will scale it again.",
  ],
  "Availability Slots": [
    "Recompute availability whenever date or duration changes so the full session fits the schedule.",
    "Avoid checking only the start time because a booking can overlap an occupied interval later in the session.",
  ],
  Avatar: [
    "Use the contributor's name and a stable seed so their fallback portrait survives filtering.",
    "Avoid choosing a random seed on each render because the same person would appear to change identity.",
  ],
  Badge: [
    "Choose the type that describes the value so a version number reads differently from an approval count.",
    "Avoid using a static badge as a remove action because it has no button affordance.",
  ],
  "Booking Form": [
    "Keep the selected date, duration and start time synchronized before offering a reservation.",
    "Avoid accepting a previously valid start after extending the session without checking conflicts again.",
  ],
  Breadcrumb: [
    "List parent destinations in order and put the current page last so the path reflects hierarchy.",
    "Avoid building the trail from browser history because unrelated prior visits are rarely parent pages.",
  ],
  "Brush Chart": [
    "Keep the selected interval and the detail view on the same ordered series so both handles refer to the displayed dates.",
    "Avoid reusing old point positions after filtering the series because they may select a different period.",
  ],
  Bubble: [
    "Keep alignment consistent for each speaker and put approval or rejection in the reply text.",
    "Avoid changing the speaker's side when a status changes because alignment communicates authorship.",
  ],
  Button: [
    "Keep the action label in place while busy so people can identify the pending operation.",
    "Avoid a bare minus icon. Give it a name such as Remove plate so its effect is clear.",
  ],
  "Button Group": [
    "Label the operation shared by the group and give each icon its own action name.",
    "Avoid treating independent increment and undo commands as exclusive options because neither represents a selected mode.",
  ],
  Calendar: [
    "Retain the partial range while the user chooses an end date so the starting day stays marked.",
    "Avoid committing the first selected date as both endpoints before the range is complete.",
  ],
  Card: [
    "Name the collection and summarize its contents in the caption so readers know what opening it reveals.",
    "Avoid nesting independent buttons inside a card link because the resulting activation target is ambiguous.",
  ],
  "Card Stack": [
    "Keep current within the item list after removing a proof so the next card stays visible.",
    "Avoid covering the arrow controls with a full-card link because keyboard users need another way to advance.",
  ],
  Carousel: [
    "Give each plate a distinct title and preserve the end controls for keyboard navigation.",
    "Avoid wrapping a finite sequence back to the beginning when readers expect a clear last item.",
  ],
  "Channel Breakdown": [
    "Keep the same channel identities and counts when switching chart layouts so the selection follows the data.",
    "Avoid storing a selection by visible rank because a reordered channel could inherit the highlight.",
  ],
  Chart: [
    "Label the period and keep daily counts available by keyboard so readers can inspect individual points.",
    "Avoid comparing raw totals across unequal date windows without explaining the difference in duration.",
  ],
  Checkbox: [
    "Derive the master state from selected children and use indeterminate for a partial selection.",
    "Avoid saving indeterminate as a third answer on each child because it summarizes the group.",
  ],
  "Code Block": [
    "Pass unmodified source and its language so Copy returns runnable text.",
    "Avoid embedding display line numbers in the code string because they would enter the clipboard.",
  ],
  Collapsible: [
    "Name the hidden notes in the trigger so the user can decide whether to expand them.",
    "Avoid hiding a required correction inside a closed section without a visible error cue.",
  ],
  "Color Picker": [
    "Use six-digit hexadecimal swatches so the native picker and editable value describe the same pigment.",
    "Avoid relying on an alpha channel in a six-digit field because opacity cannot round-trip through it.",
  ],
  Combobox: [
    "Identify unavailable options and let the user navigate the remaining matching choices by keyboard.",
    "Avoid treating typed search text as a committed choice because the matching option may be disabled.",
  ],
  Command: [
    "Control open state from the launching view so Escape can return users to the same index.",
    "Avoid firing an action as the highlight moves because arrow keys are for exploring results.",
  ],
  "Command Center": [
    "Group commands by task and give them distinct names that still make sense in recent actions.",
    "Avoid adding a command to recents on hover because it would displace commands actually used.",
  ],
  "Comparison Table": [
    "Give each edition a distinct name and align equivalent fields so differences can be inspected across columns.",
    "Avoid mixing formatting conventions across editions because identical quantities can appear different.",
  ],
  "Context Menu": [
    "Bind actions to the proof that opened the menu and keep a keyboard path to the same commands.",
    "Avoid using a stale global selection because a context action might modify another proof.",
  ],
  "Contour Field": [
    "Keep settings in the parent when pairing terrain controls with direct manipulation so they update one preview.",
    "Avoid recreating initial settings on every render because this discards the user's adjustments.",
  ],
  "Conversation Panel": [
    "Make the distinction between internal notes and outgoing replies visible before submission.",
    "Avoid carrying an unsent reply into another conversation because it may address the wrong recipient.",
  ],
  "Copy Button": [
    "Pass the complete identifier even when its visible preview is abbreviated so the copied value remains usable.",
    "Avoid reporting success on pointer down because clipboard access may fail.",
  ],
  "Country Selector": [
    "Keep the selected region code for submission and display the localized country name for recognition.",
    "Avoid using translated names as record keys because changing locale changes those strings.",
  ],
  "Cover Flow": [
    "Use distinct cover titles and keep the arrow controls reachable when swiping is unavailable.",
    "Avoid putting a second horizontal drag interaction on the cover because it competes with browsing.",
  ],
  "Currency Input": [
    "Set currency and locale explicitly so decimal entry and the formatted price agree.",
    "Avoid assuming every currency uses hundredths because the correct smallest increment varies.",
  ],
  "Daily Agenda": [
    "Feed the agenda and date selector the same bookings so the occupancy strip matches the selected day.",
    "Avoid rounding a booking to the nearest half hour for display in the list because the strip is less precise than the schedule.",
  ],
  "Dashboard Grid": [
    "Choose minWidth using the longest expected total and its label so the grid can reflow before text clips.",
    "Avoid fixing the column count from viewport width because a sidebar can reduce the actual space available.",
  ],
  "Grouped Table": [
    "Choose a grouping key readers recognize and summarize only the filtered rows.",
    "Avoid combining groups with different units into one subtotal.",
  ],
  "Tree Picker": [
    "Use unique leaf IDs and show the selected count when folders are closed.",
    "Avoid changing hidden selections when the user selects search results.",
  ],
  "Blog Grid": [
    "Use short summaries and descriptive article titles. Supply a body or a destination for each story.",
    "Avoid placing essential text only inside a cover.",
  ],
  "Data Table": [
    "Prioritize identifying fields and keep row identities stable so selection follows records through sorting and pagination.",
    "Avoid placing the only record identifier in a low-priority column because narrow layouts may move it into details.",
  ],
  "Date Reel": [
    "Update the selected date across week boundaries and pass bookings so session markers follow the schedule.",
    "Avoid using a session dot as a free-time indicator because it records occupancy.",
  ],
  "Date Time Range Picker": [
    "Initialize both endpoints in the local date-time format so users can check the interval before submitting.",
    "Avoid appending a UTC suffix to a local input without converting it because that changes the intended instant.",
  ],
  "Delivery Tracker": [
    "Set current from the shipment record so the active milestone reflects real progress.",
    "Avoid advancing the shipment when someone inspects a future step. Inspection only changes the details shown.",
  ],
  "Description List": [
    "Give each value a distinct term so the definition list reads as a sequence of clear pairs.",
    "Avoid repeating a label within the list because labels also serve as React keys.",
  ],
  Dialog: [
    "Use a named trigger and a task-specific title so users can identify the edit and return to its opener.",
    "Avoid closing on an invalid submission because the field and its correction would disappear.",
  ],
  Direction: [
    "Set dir and lang together so layout and pronunciation follow the selected language.",
    "Avoid reversing child order manually because the direction provider already mirrors directional controls.",
  ],
  "Dispatch Inbox": [
    "Supply tickets from the intended queue so the request details and reply history stay together.",
    "Avoid promising email delivery from the preview. A reply changes the local conversation.",
  ],
  "Dithered Image": [
    "Check the one-bit rendering at its displayed size and adjust density until the subject stays recognizable.",
    "Avoid using the dithered preview to judge color accuracy because it encodes luminance alone.",
  ],
  "Dock Navigation": [
    "Give each icon a destination label so keyboard and screen reader users can identify each section.",
    "Avoid mixing one-time actions into the dock because its active indicator represents a destination.",
  ],
  "Donut Chart": [
    "Supply nonnegative shares in one unit so the central total has a clear meaning.",
    "Avoid hiding the legend because it provides a second way to select a narrow segment.",
  ],
  "Dot Matrix": [
    "Flatten samples row by row and set columns to the source width so dots line up with their neighbors.",
    "Avoid passing raw byte values. Normalize them to the zero-to-one range to preserve differences in dot size.",
  ],
  Drawer: [
    "Keep short settings together and leave Done reachable so users can dismiss the drawer without dragging.",
    "Avoid relying on the handle as the only exit because keyboard users cannot perform the drag gesture.",
  ],
  "Dropdown Menu": [
    "Name the trigger for the record being edited so adjacent menus have distinct targets.",
    "Avoid using action callbacks as a persistent selection field. A select keeps the chosen value visible.",
  ],
  "Dynamic Form Builder": [
    "Give every field a stable name so reordering the schema preserves the meaning of submitted values.",
    "Avoid deriving field names from positions because moving a question would change its submission key.",
  ],
  "Edition Analytics": [
    "Supply days in chronological order so the initial window shows the latest observations.",
    "Avoid treating a filtered CSV as the full ledger because the active interval and channel narrow the export.",
  ],
  "Edition Configurator": [
    "Add the configured line received by onAdd so the selected paper, size and quantity reach the bag.",
    "Avoid rebuilding the line from product defaults because that discards the chosen configuration.",
  ],
  "Edition Proof": [
    "Render settings and the artist mark from the same revision so the proof identifies the shown work.",
    "Avoid reusing a previous edition’s initials when switching sheets because that misattributes the proof.",
  ],
  "Edition Shop": [
    "Give each product a distinct identity so shoppers can distinguish similar prints when reviewing the bag.",
    "Avoid issuing a payment receipt from the simulated confirmation because no charge occurs in the preview.",
  ],
  "Editorial Empty": [
    "Name the missing record and offer a concrete first action so a new collection has an obvious starting point.",
    "Avoid using a first-run invitation during loading because existing records may still arrive.",
  ],
  Empty: [
    "Pair the error state with a retry action so users can recover from a failed load.",
    "Avoid suggesting that users create their first plate after a failed fetch because the register may already contain plates.",
  ],
  "Empty State": [
    "Offer Clear filters when a search hides existing records so the collection can be recovered.",
    "Avoid showing the create-first-record prompt during loading because the collection may already contain data.",
  ],
  "Expandable Search": [
    "Use the controlled query to filter results so Escape also restores the complete list.",
    "Avoid keeping a second independent query for the results because the list could remain filtered after the field closes.",
  ],
  Field: [
    "Put shared instructions in help and name the choice set in the legend so each option has context.",
    "Avoid disabling only the first choice for a locked record because the remaining choices would still accept changes.",
  ],
  "Expandable Screen": [
    "Use a focusable trigger that forwards its ref and give the screen a descriptive title.",
    "Keep draft state outside the screen when closing should preserve edits.",
  ],
  "Filter Bar": [
    "Give fields stable IDs and provide ISO calendar dates. Select several options to match any within a field.",
    "Avoid applying a hidden constraint. Show active values and the number of results.",
  ],
  "File Explorer": [
    "Track the selected file by its id from onOpen so identical names in separate folders remain distinguishable.",
    "Avoid describing the folder search as a global search because results are scoped to the current location.",
  ],
  "File Upload": [
    "Set accept and maxBytes to match the destination and handle the accepted files in the parent form.",
    "Avoid showing an upload success message on selection because choosing a file does not transfer it.",
  ],
  "Filter Builder": [
    "Share the rules array with the toolbar and result set so each comparison updates the same view.",
    "Avoid treating a quantity as text because alphabetical comparisons can put 100 before 20.",
  ],
  "Floating Action Toolbar": [
    "Label the toolbar by its target and name each action so arrow-key users know what a button changes.",
    "Avoid leaving decrement active at the minimum quantity because another press would produce an invalid order.",
  ],
  Form: [
    "When using noValidate, provide a useful error and focus the invalid field so users can correct the submission.",
    "Avoid clearing valid fields on a failed submit because the user would have to rebuild the draft.",
  ],
  Gauge: [
    "Use a named quantity with a meaningful upper bound so pointer position has a clear interpretation.",
    "Avoid substituting zero for a missing reading because zero indicates a measured value.",
  ],
  "Graphic Identity Card": [
    "Put the project name in the title and the issuing organization in issuer so readers can identify both.",
    "Avoid encoding publication status solely in the artwork. Write it in the status field.",
  ],
  "Graphic Progress": [
    "Convert completed work to a percentage so each filled dot represents one percentage point.",
    "Avoid supplying a fraction such as 0.75 for 75 percent because the display expects a hundred-point scale.",
  ],
  "Halftone Image": [
    "Use a same-origin image or a server that permits canvas sampling so the renderer can read pixel values.",
    "Avoid assuming an image can be sampled just because it loads in an image element. Cross-origin restrictions can block pixel access.",
  ],
  "Halftone Portrait": [
    "Choose a portrait with the face inside the crop so the screened image remains recognizable at badge size.",
    "Avoid embedding the person’s name in the photo because cropping and screening can obscure small text.",
  ],
  Heatmap: [
    "Match each label to the value at the same index so keyboard inspection announces the correct day.",
    "Avoid sorting volumes separately from dates because that would associate observations with the wrong cells.",
  ],
  "Hold To Confirm": [
    "Perform approval inside onConfirm so a short release can still cancel the action.",
    "Avoid handling approval on pointer down because it bypasses the hold interval and keyboard confirmation path.",
  ],
  "Hover Card": [
    "Keep the contributor’s name visible and use the card for supplementary credits so the trigger stands on its own.",
    "Avoid putting a required workflow step inside the transient preview because users can dismiss it while moving focus.",
  ],
  "Image Compare": [
    "Align the crops and label both layers so the divider reveals the actual change.",
    "Avoid comparing unrelated viewpoints because moving the divider would also shift the subject.",
  ],
  "Inline Editable": [
    "Use required for a record that must retain a title so an empty edit cannot replace it.",
    "Avoid saving every draft keystroke externally because Escape needs to restore the previous value.",
  ],
  Input: [
    "Use readOnly for an access key that people may still need to select and copy.",
    "Avoid using placeholder text as the only label because it disappears during entry.",
  ],
  "Input Group": [
    "Name the editable input and any reset button separately so the group label does not have to explain both controls.",
    "Avoid storing a fixed currency prefix in the editable value because users could delete the unit or submit it twice.",
  ],
  "Input OTP": [
    "Keep the code as a string and match maxLength to the expected digit count so leading zeroes survive paste.",
    "Avoid treating onComplete as successful verification because it only signals that all slots are filled.",
  ],
  Item: [
    "Give the trailing bookmark button a record-specific name so repeated actions can be distinguished in a list.",
    "Avoid wrapping an item with a trailing button in another button because nested interactive controls conflict.",
  ],
  "Kanban Board": [
    "Update the item’s column by id in onMove so dragging and selecting a stage produce identical results.",
    "Avoid removing the stage selector because it provides a way to move cards without dragging.",
  ],
  Kbd: [
    "Show the actual key combination beside the action and implement its handler in the intended focus scope.",
    "Avoid relying on the keycap to register a shortcut because it only renders the key label.",
  ],
  "Key Value Panel": [
    "Use the record name as the panel title so the displayed attributes and actions have a clear owner.",
    "Avoid putting batch actions in the panel header because they could be mistaken for actions on the named record.",
  ],
  Label: [
    "Match htmlFor to a unique input id so activating the label focuses the corresponding field.",
    "Avoid using the Required annotation alone because the input still needs its own required constraint.",
  ],
  Marker: [
    "Use the marker to identify a section and provide a separate disclosure button so the note remains keyboard accessible.",
    "Avoid making the decorative stroke the only control for a note because it lacks a clear action label.",
  ],
  "Master Detail": [
    "Keep current synchronized with the selected record so the detail view follows list navigation.",
    "Avoid retaining an id after its record disappears because the detail view could describe a stale selection.",
  ],
  Menubar: [
    "Group related document actions under short names so horizontal keyboard navigation reaches the intended menu quickly.",
    "Avoid replacing the menu’s arrow-key behavior with page shortcuts because those keys move between command groups.",
  ],
  Message: [
    "Supply the author and set self consistently so the sender remains identifiable even without visual alignment.",
    "Avoid relying on bubble color alone to distinguish replies because color carries no spoken author information.",
  ],
  "Message Scroller": [
    "Name the conversation log and keep its jump controls available so users can reach the earliest or latest entry.",
    "Avoid wrapping the log in a second scrollable container because keyboard scrolling can move the wrong viewport.",
  ],
  "Metric Card": [
    "Pair the headline figure with a comparison from the same reporting period so the change is interpretable.",
    "Avoid substituting zero for an unknown change because that implies the metric stayed flat.",
  ],
  Microchart: [
    "Keep signed observations in sequence so gains and losses appear on the correct sides of zero.",
    "Avoid converting values to absolute magnitudes because that removes the distinction between increases and decreases.",
  ],
  "Micrographic Status": [
    "Update label and active together so the visible availability text agrees with the indicator.",
    "Avoid leaving Connected visible when the light turns off because the label would contradict the actual state.",
  ],
  "Mobile Navigation": [
    "Use short destination names and let the strip wrap so each touch target stays readable on narrow screens.",
    "Avoid forcing a single compressed row because long names can crowd neighboring destinations.",
  ],
  "Multi Select": [
    "Initialize the list with valid option names so selected finishes can be found and removed again.",
    "Avoid clearing selections when the filter changes because users may be combining options from different searches.",
  ],
  "Multi Step Form": [
    "Give controls distinct names across steps so the final FormData preserves answers from earlier pages.",
    "Avoid submitting the whole form on a navigation click because later steps may still have required questions.",
  ],
  "Native Select": [
    "Use disabled on temporarily unavailable options so users can see the choice and understand its availability.",
    "Avoid conveying availability through option color alone because native pickers can replace custom styling.",
  ],
  "Navigation Menu": [
    "Map each destination in onSelect to its section so choosing a directory entry changes the visible location.",
    "Avoid navigating when a group merely opens because users may be inspecting its destinations.",
  ],
  "Notification Center": [
    "Save the updated collection from onChange so read and dismissed notices stay consistent across filters.",
    "Avoid replacing the source list with the unread subset because doing so would discard read history.",
  ],
  "Number Input": [
    "Choose a step that matches the allowed quantity increment and align the initial value with the minimum.",
    "Avoid using a numeric stepper for identifiers because leading zeroes can be lost and arithmetic has no meaning.",
  ],
  "Onboarding Checklist": [
    "Give each task a concrete completion condition so the progress bar reflects work done.",
    "Avoid treating an opened instruction as a completed step because the user may still need to perform it.",
  ],
  "Order Summary": [
    "Use the delivery method and total supplied to onConfirm so confirmation reflects the final shipping choice.",
    "Avoid quoting the original subtotal after edits because removals and quantity changes affect the amount due.",
  ],
  Pagination: [
    "Store the zero-based page index returned by go so the first and last arrow states match the visible page.",
    "Avoid passing a one-based page number directly because the previous control would stay enabled on the first page.",
  ],
  "Paper Swatches": [
    "Keep the selected finish in value and update it through onChange so the chosen paper follows the order.",
    "Avoid identifying papers by swatch color alone because similar finishes need distinct names.",
  ],
  "Password Input": [
    "Match minLength to the account policy so the remaining count is accurate.",
    "Avoid logging the revealed value in analytics because it contains a credential.",
  ],
  "Period Explorer": [
    "Keep points in date order so brushing selects consecutive days.",
    "Avoid reporting zero change when the preceding window is unavailable because a comparison requires both periods.",
  ],
  "Pigment Label": [
    "Pair each tone with a short state name so a grayscale print still communicates status.",
    "Avoid assigning the same word to different workflow stages because color alone cannot disambiguate them.",
  ],
  Popover: [
    "Anchor short supporting details to the control that opens them so the reader keeps their place.",
    "Avoid mandatory confirmations here because focus can move to the rest of the page.",
  ],
  "Press Room": [
    "Export the current proof as SVG before leaving to keep a portable copy.",
    "Avoid promising permanent storage for saved variations because they belong to the current session.",
  ],
  "Print Loupe": [
    "Use the same product and paper as the purchase selection so the magnified proof matches the order.",
    "Avoid overriding arrow keys while zoomed because keyboard users rely on them to pan.",
  ],
  "Print Mixer": [
    "Feed the preview and mixer from one settings object so each adjustment changes the visible print.",
    "Avoid resetting unrelated settings when phase changes because that destroys a carefully tuned composition.",
  ],
  "Priority Picker": [
    "Write each choice back to the active ticket so the marker follows its priority.",
    "Avoid adding a fourth severity to the data without extending the picker because it exposes only three levels.",
  ],
  Progress: [
    "Use the unknown-duration variant until a meaningful percentage is available.",
    "Avoid estimating completion from elapsed time alone because stalled work could appear finished.",
  ],
  "Property Inspector": [
    "Preserve the type of each edited property so switches stay Boolean and quantities stay numeric.",
    "Avoid applying a previous selection’s pending edits to a newly selected edition because the records differ.",
  ],
  "Quantity Stepper": [
    "Set max to the available quantity and update the total from the accepted count.",
    "Avoid keeping a previously valid quantity after stock drops below it because the order would exceed availability.",
  ],
  Questionnaire: [
    "Keep questions in a stable order while revising answers so Back returns to the expected prompt.",
    "Avoid treating an intermediate selection as a completed submission because the user can revise earlier answers.",
  ],
  "Radio Group": [
    "Give the set a shared legend such as Resolution so the choices read as answers to one question.",
    "Avoid unrelated preferences in one set because choosing one clears the previous selection.",
  ],
  Rating: [
    "Label the quality being rated and keep the scale consistent so scores remain comparable.",
    "Avoid selecting a middle score by default in a new survey because untouched responses could skew the result.",
  ],
  "Reaction Bar": [
    "Update the chosen reaction’s count and selected state together so a second press reverses the vote.",
    "Avoid clearing other reactions when one is selected because each represents an independent response.",
  ],
  "Reorderable List": [
    "Map the ordered IDs from onChange back to the source records so keyboard and drag moves produce the same sequence.",
    "Avoid using array positions as IDs because positions change after every move.",
  ],
  "Reply Composer": [
    "Route posted messages by kind so internal notes stay separate from customer replies.",
    "Avoid sending every body through the reply channel because that can disclose private notes.",
  ],
  Resizable: [
    "Give each side enough room for its smallest usable layout so both panes remain operable at the limits.",
    "Avoid placing an overlay over the divider because it blocks dragging and hides the focus cue.",
  ],
  "Resolution Toggle": [
    "Bind resolved to the displayed request so reopening changes the correct record.",
    "Avoid deriving resolution from priority because a low-priority request may still need action.",
  ],
  "Responsive Sidebar": [
    "Keep the same destination names and active item in wide and compact layouts so navigation stays predictable.",
    "Avoid stripping accessible names when hiding text because icon-only destinations need labels.",
  ],
  "Ruler Slider": [
    "Set measurement bounds and include the unit beside the reading to make each adjustment unambiguous.",
    "Avoid switching between millimetres and inches by changing the suffix alone. Convert the bounds and value together.",
  ],
  "Scroll Area": [
    "Name the region after its contents so keyboard users can distinguish adjacent registers.",
    "Avoid nesting vertical scrollers around the same list because users can lose track of which region moves.",
  ],
  "Search Toolbar": [
    "Apply the query and field rules to the same source rows so every displayed result meets the active filters.",
    "Avoid searching only the current page because matching records on later pages would disappear.",
  ],
  "Segmented Measurement": [
    "Set the maximum and unit to match the instrument so a filled strip has a clear meaning.",
    "Avoid deriving precise readings from the lit segment count because segment boundaries round the display.",
  ],
  Select: [
    "Give options distinct names so type-ahead can locate the intended entry.",
    "Avoid putting commands among stored choices because selecting an option represents a value change.",
  ],
  Separator: [
    "Align the separator with the boundary between related groups so readers can follow the reading order.",
    "Avoid using a decorative divider as the only section label because it cannot explain the content.",
  ],
  "Settings Layout": [
    "Keep drafts above the section switcher so moving between preferences preserves edits.",
    "Avoid displaying a saved state on section change because navigation alone cannot confirm persistence.",
  ],
  Sheet: [
    "Show the selected record’s name alongside its specifications so the edge panel has a clear subject.",
    "Avoid switching records silently while the sheet is open because edits could land on the wrong item.",
  ],
  Sidebar: [
    "Associate counts with their section names so badges stay attached when destinations move.",
    "Avoid relying on badge totals as labels because counts change independently of the destination.",
  ],
  "Signature Pad": [
    "Offer typed initials alongside drawing so people without a pointer can leave a mark.",
    "Avoid rasterizing the mark after each stroke because undo needs separate stroke data.",
  ],
  Skeleton: [
    "Match the placeholder footprint to the incoming text or image so loading causes minimal movement.",
    "Avoid leaving the skeleton visible after a failed request because it suggests work is still pending.",
  ],
  Slider: [
    "Match step to the smallest useful adjustment and pass two values when choosing a range.",
    "Avoid rounding a fractional value on every change because this can swallow keyboard increments.",
  ],
  "Slope Chart": [
    "Compare the same channels across two named periods so each slope traces one ranking change.",
    "Avoid connecting entries by sorted position because a change in rank can join different channels.",
  ],
  Sonner: [
    "Queue distinct outcomes separately so dismissing one notice preserves the others.",
    "Avoid emitting a notice for every progress tick because the stack can bury actionable updates.",
  ],
  Sparkline: [
    "Pass observations in chronological order and name the series so the last point represents the latest reading.",
    "Avoid comparing heights across independently scaled sparklines because they may cover different ranges.",
  ],
  "Specimen Card": [
    "Pair a recognizable specimen name with a stable code so similar editions can be distinguished.",
    "Avoid assigning the current list position as the code because sorting would change the identity.",
  ],
  Spinner: [
    "Keep a descriptive pending label available when rotation stops for reduced motion.",
    "Avoid a spinner as the only failure state because users need a recovery action when work stops.",
  ],
  "Split View": [
    "Drive both editor and preview from the same draft so changes remain visible across pane resizing.",
    "Avoid remounting the editor on divider movement because it can reset the caret and unsaved input.",
  ],
  "Status Bar": [
    "Pair sync failures with a relevant action such as Retry so the user can recover in context.",
    "Avoid announcing every transfer byte because repeated updates can crowd out meaningful status changes.",
  ],
  Stepper: [
    "Set furthest to the last reachable step so navigation respects prerequisites.",
    "Avoid passing a no-op onStepChange for read-only progress because it creates controls that appear actionable.",
  ],
  "Studio Calendar": [
    "Keep week and month views on the same booking records so rescheduling updates both calendars.",
    "Avoid treating a preview reservation as a confirmed booking because its changes stay local.",
  ],
  "Swipe Actions": [
    "Keep the menu equivalent of each swipe action so a keyboard user can operate the row.",
    "Avoid committing a destructive action on the reveal gesture because users may only be inspecting available commands.",
  ],
  Switch: [
    "Label the setting consistently and derive dependent controls from its checked state so availability stays clear.",
    "Avoid changing the label from Enable to Disable after a press because the state is already announced separately.",
  ],
  Table: [
    "Describe header selection as applying to the visible page so bulk actions have a clear scope.",
    "Avoid using the total search count as the selected count because matching rows can span multiple pages.",
  ],
  Tabs: [
    "Give each panel a short unique tab name so arrow-key navigation has recognizable stops.",
    "Avoid using a tab to submit a form because changing panels should preserve the current draft.",
  ],
  "Tag Input": [
    "Explain the accepted paste format near the field so a list of labels can be imported in one step.",
    "Avoid using repeated tags to encode quantities because duplicates are discarded.",
  ],
  "Technical Information Card": [
    "Normalize readings to percentages and keep their order stable so matching axes remain comparable.",
    "Avoid averaging raw temperatures and counts on one dial because their units differ.",
  ],
  Textarea: [
    "Match maxLength to the accepted note length so the counter reflects the real limit.",
    "Avoid shortening pasted notes silently on submission because the writer may lose important context.",
  ],
  "Time Dial": [
    "Express the bounds and increment in minutes so dragging and keyboard steps use the same time scale.",
    "Avoid passing a clock number such as 930 for 9:30 because the dial expects minutes since midnight.",
  ],
  Timeline: [
    "Order dated events consistently so readers can follow the release sequence.",
    "Avoid sorting formatted dates alphabetically because month names can scramble chronology.",
  ],
  Toast: [
    "Use a brief confirmation for a completed action so readers can continue without interruption.",
    "Avoid placing the only recovery link in a temporary notice because it disappears on expiry.",
  ],
  Toggle: [
    "Bind pressed to the visibility of the registration grid so its state reflects the canvas.",
    "Avoid a pressed state for a one-time command because it implies a continuing mode.",
  ],
  "Toggle Group": [
    "Keep one reporting interval selected and refresh the displayed count with it so the time range is unambiguous.",
    "Avoid combining independent filters in the same group because choosing one would clear the others.",
  ],
  Tooltip: [
    "Attach a short instruction to an independently named control so the action is understandable before hover.",
    "Avoid links inside the hint because closing it on focus change makes them difficult to reach.",
  ],
  Trace: [
    "Supply each step’s own duration in milliseconds so the sum represents the measured run.",
    "Avoid cumulative timestamps because summing them counts earlier steps repeatedly.",
  ],
  "Tree Table": [
    "Sort sibling rows within each parent so editions stay attached to the correct series.",
    "Avoid flattening the hierarchy before filtering because matching children can lose their parent context.",
  ],
  "Tree View": [
    "Use stable node identifiers and meaningful folder names so keyboard selection survives data refreshes.",
    "Avoid using identical document titles as keys because different folders may contain files with the same name.",
  ],
  "Triage Queue": [
    "Retain the active state filter while searching by ticket ID so the results reflect the current queue.",
    "Avoid treating a filtered-out ticket as deleted because it may simply belong to a different state.",
  ],
  "Virtualized List": [
    "Return a stable rowKey and keep record heights uniform so scroll offsets match the mounted rows.",
    "Avoid storing edits only inside each row because offscreen rows unmount.",
  ],
  "Waffle Chart": [
    "Use counts from one shared total and expose the exact allocation so readers can check small shares.",
    "Avoid deriving counts from colored tiles because each tile rounds the share to one percentage point.",
  ],
}

export default guidance

/** @type {Record<string, string>} */
const categories = {
  "Motion lab":
    "Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.",
  Blocks:
    "Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.",
  Screens:
    "Try each task using the keyboard and mobile preview. Keep focus on the active panel during layout changes and announce completed actions.",
  Interactions:
    "Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.",
  Actions:
    "Use a verb for the accessible name. Check Enter and Space activation, visible focus and the disabled state.",
  Forms:
    "Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.",
  Navigation:
    "Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.",
  Feedback:
    "Announce updates with a polite live region. Avoid stealing focus for background work or relying on pigment alone.",
  Overlays:
    "Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.",
  Print:
    "Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.",
  "Data display":
    "Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.",
}
/** @type {Record<string, string>} */
const notes = {
  "File Explorer":
    "Offer a Move menu as an alternative to dragging. Verify that descendants are excluded and folder changes are announced.",
  "Expandable Screen":
    "Check Escape, focus return, scroll locking and reduced motion with both card and button triggers.",
  "Filter Bar":
    "Use named range inputs, expose invalid intervals and announce the filtered result count.",
  "Empty State":
    "Keep focus on the current control when the message changes. Use a specific action that resolves the empty view. Reserve loading indicators for requests still in progress.",
  "Hold To Confirm":
    "Provide an untimed alternative. Test Enter twice to confirm and Escape to cancel. For irreversible actions, add an explicit confirmation step.",
  "Image Compare":
    "Give both layers accessible names and label the slider with the property being compared.",
  "Grouped Table":
    "Name each group and expose its expanded state. Check that selection survives a change of width.",
  "Tree Picker":
    "Verify mixed checkboxes, branch expansion with Space and selection after clearing a query.",
  "Blog Grid":
    "Keep the active topic pressed and give each reading action a unique accessible name.",
  "Data Table":
    "Use stable row IDs and mark a primary column. Check sort announcements and resize the focused divider with arrow keys. Switch widths after selecting a row.",
  "Tree Table":
    "Name each expansion control, expose aria-expanded and retain the parent in filtered results.",
  "Tree View":
    "Test arrow navigation, Home and End, and verify that collapsing a branch leaves focus on a visible node.",
  "Virtualized List":
    "Expose total size and position even when only a window of records is mounted.",
  "File Upload":
    "Offer keyboard file selection alongside drag and drop. Announce rejected files and validate uploads on the server.",
  "Color Picker":
    "Include the hexadecimal value in text and check foreground contrast on the chosen surface.",
  "Password Input":
    "Label the reveal action and preserve focus and autocomplete behavior when visibility changes.",
  Slider:
    "Set descriptive thumb labels and units. Test small increments with the arrow keys.",
  Tooltip:
    "Make the trigger keyboard focusable. Keep essential instructions outside the tooltip.",
  Button:
    "Give icon-only actions an accessible name. Test Enter, Space and the pending state.",
  "Input OTP":
    "Allow pasting a full code and provide one accessible name for the whole sequence.",
  Chart:
    "Include the period and units in text and provide an alternative way to read individual data points.",
  Calendar:
    "Check month navigation, selected dates and unavailable days with a keyboard.",
  "Kanban Board":
    "Provide an alternative to dragging. Test moving a card using the keyboard and verify its new column.",
  "Halftone Portrait":
    "Supply a concise alt value or use empty alt text when adjacent content already names the person.",
}

/**
 * @param {string} name
 * @param {string} category
 */
export function accessibility(name, category) {
  return notes[name] ?? categories[category]
}

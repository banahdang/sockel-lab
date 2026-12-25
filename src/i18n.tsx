import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Note } from './core/types'

/**
 * All customer-facing copy, in English and Swedish. The internal view and the
 * stored order record stay in English.
 */
const en = {
  langName: 'English',
  nav: { order: 'Order', addAnother: 'Add another piece' },
  landing: {
    audience: 'For museums, galleries, shops, studios and students',
    headline: 'Furniture made to show things.',
    claim: 'A better standard for exhibitions.',
    lede: 'Podiums, benches, cabinets and tables in plywood, built to your measurements. Set the size, see the price, send the request.',
    cta: 'Start a design',
    heroAlt: 'Plywood book display wall and plinth in a reading corner',
    choose: 'Choose a piece',
    go: 'Design yours →',
    from: (price: string, vat: string) => `From ${price}${vat ? ` ${vat}` : ''}`,
    steps: [
      { title: 'Design', text: 'Pick a piece and set width, depth and height in 10 mm steps. The price updates as you go.' },
      { title: 'Request', text: 'Send us the design. We check it and return drawings for your approval.' },
      { title: 'We build', text: 'Made to order in plywood by our workshop, then delivered ready to use.' },
    ],
    footer: 'Birch plywood BB/BB. Prices are indicative until we confirm your order.',
    instTitle: 'How ordering works for institutions',
    inst: [
      { title: 'Design and price', text: 'Set the sizes and finish. The price is shown at once.' },
      { title: 'Send a request', text: 'Add your opening date if you have one, and your reference or purchase order number if you use one.' },
      { title: 'Quote', text: 'We send a written quote with the confirmed price, delivery and lead time.' },
      { title: 'Drawings', text: 'We send drawings with all measurements. Nothing is built until you approve them.' },
      { title: 'Production and delivery', text: 'The piece is built in a joinery workshop and delivered as agreed in the quote. Delivery is to the street door or loading dock; carrying in can be added.' },
      { title: 'Invoice', text: 'We send the invoice to the address or e-invoice route you give us. Organisations are invoiced after delivery, with no advance payment. The number of days is stated in the quote.' },
    ],
    serviceTitle: 'Making, handover and buying',
    service: [
      {
        title: 'Making',
        lines: [
          'Each piece is made to order in a joinery workshop. Nothing is cut until you approve the drawings.',
          'Pieces leave the workshop assembled and wrapped.',
          'Appearance follows the BB/BB grade as described under Questions. Matching per piece is an option priced in the quote.',
        ],
      },
      {
        title: 'Delivery or collection',
        lines: [
          'Delivery: freight is a separate line on the quote, at the carrier\'s price for your address.',
          'Collection near Malmö: no freight line. We book a time, check the pieces together and both sign a handover receipt.',
          'You choose on the order page, and the quote states the terms.',
        ],
      },
      {
        title: 'Buying as an institution',
        lines: [
          'You get a written quote ex VAT and incl. VAT, with the total before you approve anything.',
          'Tell us how you receive invoices (supplier portal or Peppol) and which reference code must be on the invoice.',
          'Changes are free to ask for until you approve the drawings; the price is recalculated.',
        ],
      },
      {
        title: 'Buying as a small business, studio or private person',
        lines: [
          'Choose the invoice as a PDF by email on the order page. No purchase order or portal is needed.',
          'Private buyers see prices incl. VAT on the order page.',
          'Pieces made to your own measurements have no 14-day right of withdrawal. If every piece is one of the suggested sizes, unchanged, the quote states whether it applies. The order page says so before you send, and you can cancel free of charge until you approve the drawings.',
        ],
      },
    ],
    forTitle: 'Who is it for?',
    tabs: { galleries: 'Galleries', shops: 'Shops', designers: 'Architects and designers', students: 'Students' },
    pageTitle: 'Plywood display furniture to measure',
    shopTitle: 'Display for the counter, the shelf and the window',
    shopText: 'A riser lifts small goods to a second level on a counter or a shelf, and three risers of different heights make steps. A cube stands on the floor, the counter or a table. Set the sizes to your own counter in 10 mm steps and see the price at once. Need several the same? Set the quantity before you add it to the order. A small business gets the invoice as a PDF by email, with no purchase order. On the order page you can say when someone is there to receive the delivery.',
    shopCta: 'Design a riser',
    shopCube: 'Or a cube',
    galleryTitle: 'Plinths sized to the work',
    galleryText: 'Set width, depth and height in 10 mm steps and see the price before you contact us. Choose unfinished birch to paint it in the gallery\'s wall colour. Three plinths can be made to store inside each other. Must the delivery arrive on the fair\'s build-up day? Tick that in the request, and the quote states the price.',
    galleryCta: 'Design a plinth',
    galleryNest: 'Three that nest',
    gallerySample: 'Ask for a finish sample first',
    designerTitle: 'You design. Your client orders.',
    designerText: 'Set the sizes, see the price and download drawings for CAD. Then send your client one link with the pieces, the quantities and the delivery choices, ready to check and request.',
    designerTake: 'What you take with you, without writing to us:',
    designerList: [
      'A dimension drawing of every piece as SVG, as DXF in millimetres for CAD, and a 3D model (OBJ)',
      'A specification sheet per piece, and one order sheet with all lines and the price',
      'Your own position number or room on each line of the order: it is printed on the drawings and on the label of the piece',
      'A finish sample by post before anyone orders',
    ],
    designerSample: 'Ask for a finish sample',
    designerCta: 'Start with a model table',
    designerPlinth: 'Or a plinth',
    studentTitle: 'Degree show, or a small budget',
    studentLines: (price: string, weeks: number) => [
      `The lowest price is unfinished birch in 18 mm: you oil or paint it yourself. A 300 × 300 × 900 plinth is ${price} incl. VAT.`,
      'Collect near Malmö and there is no freight line. You choose it on the order page.',
      'A nesting set of three plinths stores and travels inside the largest one.',
      `Count back from your opening: the planned production time is about ${weeks} weeks from approved drawings. Enter the date on the order page and it shows the last day to approve.`,
      'Paying yourself? Choose "Private": prices are shown incl. VAT, and the terms for made-to-measure pieces are shown before you send. You pay by bank transfer against an invoice: no card and no account are needed. If your school pays, choose "Organisation" and give its invoice address and reference.',
      'Ordering as a class? Put everyone\'s pieces in one order and write a name on each line with "+ Add your own number or mark". Share the order link so each person can check their line: one delivery, and one freight line to split.',
    ],
    studentCta: 'Start from the lowest-priced plinth',
    studentNest: 'Design a nesting set',
    trustTitle: 'What is settled, and what is not yet',
    trust: [
      {
        title: 'Settled',
        lines: [
          'Material: birch plywood, grade BB/BB on both faces, in 18, 21 or 24 mm.',
          'Appearance: the grain runs vertically on the sides and front to back on the top. Patches and colour variation belong to the grade. Faces are matched only if you order it.',
          'Price: shown excl. and incl. VAT while you design. The written quote is the one that counts.',
          'Nothing is cut until you have approved the drawings.',
        ],
      },
      {
        title: 'Not yet',
        lines: [
          'Load: no load test has been done, so we state no figure in kg. Tell us the heaviest object and we answer in the quote. The answer can be no.',
          'Benches: the same applies to seating. Spans and thicknesses are provisional until tested.',
          'Lead time and freight: stated in the quote, once the workshop and the carrier have given theirs in writing.',
          'Dimensional tolerance: stated in the quote.',
          'Delivered projects: none to show yet.',
        ],
      },
    ],
    foldHint: 'Show',
    faqTitle: 'Questions',
    faq: [
      {
        q: 'What is BB/BB birch plywood, and what does it look like?',
        a: 'BB/BB is a common grade for birch plywood. Both faces are BB. The surface is smooth and even, with some natural colour variation. You may see small sound knots and neat oval patches where the veneer has been repaired.',
      },
      {
        q: 'Do the faces of one piece match in colour and grain?',
        a: 'Not by default. The grain runs vertically on the sides and front to back on the top. The panels of one piece can come from different sheets, so colour and grain can differ from one face to the next, and the plywood edges show at the joints. If you want the faces of each piece matched, say so in your request and the quote will show what it adds.',
      },
      {
        q: 'Which finishes can I choose?',
        a: 'Clear oil, white stain, grey stain or black stain, or unfinished if you want to oil or paint it yourself. Clear oil keeps the light birch colour. The stains let the grain show through. Colour varies a little between sheets.',
      },
      {
        q: 'Which sizes can I order?',
        a: 'You set width, depth and height within the limits shown for each piece. If you need a size outside those limits, send a request and we will look at it.',
      },
      {
        q: 'How is a podium built, and does it arrive assembled?',
        a: 'A podium is a box, open at the base, with butt joints and no fixings visible from outside. It is delivered assembled. The approximate weight of your design is shown with the price.',
      },
      {
        q: 'How much weight does it carry?',
        a: 'The pieces have not been load-tested yet, so we give no load figure. Tell us what will stand on it, how much it weighs and how it meets the top, and we will take that into the drawings.',
      },
      {
        q: 'How long does it take?',
        a: 'Lead time is confirmed with your order. Give your opening date in the request, and the quote will say whether we can meet it.',
      },
      {
        q: 'How do I care for it?',
        a: 'Wipe with a dry or slightly damp cloth. Avoid standing water. Oiled surfaces can be re-oiled when they become worn.',
      },
      {
        q: 'Can I change my order?',
        a: 'Yes, until you approve the drawings. After approval, changes may affect price and lead time.',
      },
      {
        q: 'Who measures, and how do the pieces get into the room?',
        a: 'You give the outer sizes and we make to them, so measure the place, the doors and the lift before you send the request. The drawing and the specification sheet you can download show the outer sizes and the calculated weight. Delivery is to the loading dock or street door unless you choose carrying in on the order page. If you collect near Malmö you bring your own transport: the order page lists the largest and the heaviest piece.',
      },
    ],
  },
  sample: {
    eyebrow: 'Finish sample',
    heading: 'See the finish before you order',
    lede: 'A small piece of birch plywood in the finish you are considering, sent by post. Tick the finishes you want. We reply with the price and postage. Nothing is sent or charged before you say yes.',
    which: 'Which finishes?',
    pickOne: 'Tick at least one finish.',
    name: 'Name',
    organisation: 'Gallery, company or school',
    email: 'Email',
    address: 'Postal address for the samples',
    addressHint: 'Used only to send the samples.',
    notes: 'Anything else',
    optional: 'optional',
    send: 'Request samples',
    sending: 'Sending…',
    failed: 'The request could not be sent. Check your connection and try again.',
    doneHeading: 'Sample request sent',
    doneText: (ref: string) => `Your reference is ${ref}. We reply by email with the price and postage of the samples. Nothing is sent or charged before you agree.`,
    doneAsked: 'You asked for',
    doneCopy: 'Download a copy of this request',
    back: 'Continue designing',
    backLink: 'Back to the pieces',
    copyHead: 'Sockel · finish sample request',
    copyFinishes: 'Finishes asked for',
    copyNext: 'Price and postage: stated in our reply. Nothing is sent or charged before you agree.',
    configLink: 'Not sure about the finish? Ask for a sample',
    orderLink: 'Only want to see a finish first? Ask for a sample',
  },
  products: {
    podium: { name: 'Podium', tagline: 'Box plinth for display, open at the base' },
    bench: { name: 'Bench', tagline: 'Seat on two end panels with a stretcher' },
    cabinet: { name: 'Display cabinet', tagline: 'Open-front cabinet with fixed shelves' },
    table: { name: 'Display table', tagline: 'Table for books, objects, print and models, from low model stand to work height' },
    cube: { name: 'Display cube', tagline: 'Open-front box for a floor, counter or table' },
    riser: { name: 'Display riser', tagline: 'Low bridge for a counter, shelf or table: lifts small objects to a second level' },
  } as Record<string, { name: string; tagline: string }>,
  finishes: {
    birch: 'Birch, clear oil',
    white: 'Birch, white stain',
    grey: 'Birch, grey stain',
    black: 'Birch, black stain',
    raw: 'Birch, unfinished (sanded)',
  } as Record<string, string>,
  config: {
    width: 'Width',
    length: 'Length',
    depth: 'Depth',
    height: 'Height',
    inMm: (label: string) => `${label} in millimetres`,
    presets: 'Common sizes',
    presetsHint: 'A starting point: every size stays adjustable.',
    outOfRange: 'Need a size outside these limits? Add the closest size and write the size you need under "Notes" in the request. We answer with a quote.',
    sets: 'Sets',
    setName: {
      steps: (w: number, d: number, _h: number) => `Three heights: ${w} × ${d} × 600 / 900 / 1200`,
      three: (w: number, d: number, h: number) => `Three alike: 3 × ${w} × ${d} × ${h}`,
      riserSteps: (w: number, d: number, _h: number) => `Three levels: ${w} × ${d} × 100 / 150 / 200`,
    },
    nestName: (sizes: string) => `Nesting three: ${sizes}`,
    nestHint: (mm: number) =>
      `Nesting three: each plinth stores and travels inside the next larger one, with about ${mm} mm to spare on every side. The clearance is confirmed with the drawings.`,
    nestUnavailable: (min: number, minHeight: number) =>
      `A nesting set of three needs the largest plinth to be at least ${min} × ${min} mm and ${minHeight} mm high, and at most 900 mm wide and deep (larger plinths have an internal rib).`,
    priceLabelInc: (pct: number) => `Estimated price, incl. ${pct}% VAT`,
    priceEx: (amount: string) => `${amount} excl. VAT · delivery not included`,
    lowest: (amount: string) => `Lowest price for this size: unfinished, 18 mm, ${amount}`,
    setsHintRiser: 'Adds three risers of the same width and depth to your order in one step, in the thickness and finish chosen here. The price is the sum of the three. You can change or remove each one in the order.',
    setsHint: 'Adds three podiums to your order in one step, in the thickness and finish chosen here. The price is the sum of the three. You can change or remove each one in the order.',
    leadTime: (weeks: number) => `Planned production time: about ${weeks} weeks from approved drawings. The quote confirms the time for your order.`,
    leadDate: (date: string) => `Approved today, that would be about ${date}.`,
    objectHeight: 'Height of the object (optional)',
    objectHint: (h: number) => `The top surface is ${h} mm above the floor. Enter the object's height to see where its middle and top end up.`,
    objectResult: (centre: number, top: number) =>
      `On this podium the middle of the object is ${centre} mm above the floor and its top is at ${top} mm. Compare with the figure in the view.`,
    thickness: 'Plywood thickness',
    finish: 'Material and finish',
    priceLabel: 'Estimated price, excl. VAT',
    priceIncl: (amount: string, pct: number) => `${amount} incl. ${pct}% VAT · delivery not included`,
    priceLabelExempt: 'Estimated price',
    weight: (kg: number) => `Weighs about ${kg} kg`,
    priceExempt: 'No VAT is charged · delivery not included',
    demo: 'Indicative price. We confirm it together with your drawings.',
    includes: 'Included: plywood, cutting, joints, the finish you chose, assembly, packaging. Not included: delivery (collecting near Malmö is free) and options priced in the quote.',
    measure: 'Outer sizes of the finished piece, in 10 mm steps. Measure the place it will stand in, and the doors and lift on the way.',
    downloads: 'Drawings and specification sheet',
    add: 'Add to order',
    updateLine: (line: number) => `Save the change to line ${line}`,
    addInstead: 'Add as a new line instead',
    addMany: (n: number) => `Add ${n} to order`,
    qty: 'Quantity',
    qtyLess: 'One fewer',
    qtyMore: 'One more',
    qtyTotal: (n: number, unit: string, total: string) => `${n} × ${unit} = ${total}`,
    drawing: 'Download dimension drawing (SVG)',
    drawingShort: 'Drawing (SVG)',
    drawingDxfShort: 'CAD (DXF)',
    drawingDxf: 'Download for CAD (DXF, 1:1 in mm)',
    modelObj: '3D model (OBJ, in mm)',
    modelObjHint: 'One box per panel, in millimetres. OBJ is a plain-text 3D format that most 3D and CAD programs can import. Geometry only.',
    drawingViews: { front: 'Front', side: 'Side', top: 'Top' },
    drawingFooter: (t: number, finish: string) => `Outer sizes in mm. ${t} mm birch plywood BB/BB, ${finish}. Made from your design on the site, not a workshop drawing.`,
    finishNote: 'Oil and stains let the grain show through. For a solid painted colour, such as exhibition white, choose unfinished and paint it yourselves: painting is not offered. Lacquer is not offered either.',
    rawHint: 'Unfinished: sanded, no oil or stain. You finish it yourself. Bare birch marks easily, so handle it with clean hands until it is treated.',
    spec: {
      button: 'Download specification sheet',
      hint: 'One file with the sizes, material, weight, price with and without VAT and the drawing. Opens in a browser and prints or saves as PDF: for a tutor, a school office or whoever approves the purchase.',
      heading: 'Specification',
      sizes: 'Outer sizes (width × depth × height)',
      material: 'Material',
      materialValue: (mm: number) => `Birch plywood BB/BB, ${mm} mm`,
      finish: 'Finish',
      weight: 'Calculated weight',
      weightValue: (kg: number) => `about ${kg} kg (worked out from the plywood, not weighed)`,
      price: 'Estimated price',
      priceEx: 'Estimated price excl. VAT',
      priceInc: (pct: number) => `Estimated price incl. ${pct}% VAT`,
      time: 'Production time',
      notes: [
        'This page is a specification made from the design on the site. It is not a quote and not an order.',
        'The price is the site\'s estimate for one piece on the day below. Delivery is not included: it is a separate line on the quote, or nothing if you collect near Malmö. The quote confirms the price and the dates.',
        'The pieces are not load tested yet, so no load figure is given.',
      ],
      link: 'Open or change this design:',
      dated: (date: string) => `Made on the site on ${date}.`,
    },
    copy: 'Copy link to this design',
    copied: 'Link copied',
    copyPrompt: 'Copy this link',
    figure: 'Person for scale',
    man: 'Man, 175 cm',
    woman: 'Woman, 165 cm',
    none: 'None',
    hint: 'Drag to rotate, also from below · scroll to zoom',
  },
  notes: (n: Note): string => {
    const [a = 0, b = 0] = n.values ?? []
    switch (n.id) {
      case 'rib':
        return `Sides over ${a} mm get an internal rib to support the top.`
      case 'midSupport':
        return `Benches over ${a} mm get a middle support.`
      case 'benchProvisional':
        return 'Bench spans and thicknesses are provisional until load-tested.'
      case 'tableProvisional':
        return 'Table spans are provisional until load-tested.'
      case 'centreRail':
        return `Tops deeper than ${a} mm get a third rail under the middle.`
      case 'shelves':
        return `${a} fixed ${a === 1 ? 'shelf' : 'shelves'}, about ${b} mm clear between them.`
      case 'cubeProvisional':
        return 'Made to stand on a floor, a counter or a table. Stacking and wall fixing are not tested, so we do not offer them yet.'
      case 'riserProvisional':
        return 'For small objects on a counter, a shelf or a table. Not a step or a seat: it is not load-tested, so we give no load figure. Open at the front, the back and underneath.'
    }
  },
  order: {
    drawing: 'Drawing (SVG)',
    title: 'Order',
    eyebrow: 'Your order',
    heading: 'Order summary',
    size: 'Size',
    plywood: 'Plywood',
    finish: 'Finish',
    unit: 'Unit price',
    weight: 'Weight',
    weightEach: (kg: number) => `about ${kg} kg each`,
    weightTotal: (kg: number) =>
      `Calculated weight of the order: about ${kg} kg. Worked out from the plywood, not weighed, and without packaging. Useful when you book a van or a lift.`,
    handling: (pieces: number, base: string, baseHeight: number, tallest: number, tallestBase: string, heaviestKg: number) =>
      pieces === 1
        ? `One piece: ${base} mm footprint, ${baseHeight} mm high, about ${heaviestKg} kg.`
        : `${pieces} pieces. Largest footprint ${base} mm (${baseHeight} mm high). Tallest ${tallest} mm (${tallestBase} mm footprint). Heaviest single piece about ${heaviestKg} kg.`,
    lineNo: (n: number) => `Line ${n}:`,
    matched: 'Match colour and grain between the faces of each piece',
    matchedHint:
      'Standard is BB/BB as graded, with no matching between faces. Matching usually takes more sheets, so it has its own price. Tick it and the quote states that price as a separate line before you approve anything.',
    printMatched: 'Requested in this summary: colour and grain matched between the faces of each piece. The price for that is a separate line in the quote and is not in the totals above.',
    notesHint: 'A size outside the limits, a sketch you want to send, or anything else the form does not cover: write it here and we answer in the quote.',
    heaviestObject: 'Heaviest object you plan to place on a piece (kg)',
    heaviestObjectHint:
      'The pieces are not load tested yet, so we give no load figure. If you tell us the weight, we check the build against it and answer in the quote.',
    fewer: 'One fewer',
    more: 'One more',
    qty: 'Quantity',
    view: 'Change in 3D',
    remove: 'Remove',
    subtotal: 'Subtotal, excl. VAT',
    subtotalBeforeFreight: 'Subtotal, excl. VAT, before freight',
    vat: (pct: number) => `VAT ${pct}%`,
    total: 'Total, incl. VAT',
    totalExempt: 'Total · no VAT is charged',
    demo: 'Indicative prices, confirmed together with your drawings. Delivery is quoted separately.',
    demoCollect: 'Indicative prices, confirmed together with your drawings. You collect, so no freight is added.',
    print: 'Print or save as PDF',
    printMeta: (date: string) => `Price summary from Sockel, printed ${date}. Not an order confirmation.`,
    printNoValidity: 'Prices are confirmed together with the drawings.',
    printValid: (date: string) => `Prices valid until ${date}.`,
    who: 'Who is ordering?',
    organisation: 'Company or organisation',
    private: 'Private',
    privateNote:
      'You pay after you have received the pieces: we send an invoice then, and you pay it by bank transfer (bankgiro or account number on the invoice). Card and Swish are not offered. The quote states how many days you have to pay.',
    optional: 'optional',
    orgNumber: 'Organisation number',
    reference: 'Your reference or PO number',
    mark: 'Your mark for this line',
    markShort: 'Mark',
    markExample: 'e.g. P-03, Room 2.14 or a name',
    markAdd: 'Add your own number or mark',
    splitLine: 'Give each piece its own number',
    togetherTitle: 'Ordering together with classmates or friends?',
    togetherText: 'Send them the link so everyone can check their own line. One person sends the request and gets the invoice: agree first who that is, so the order is not sent twice.',
    doneCopyTo: (address: string) => `The quote and drawings are also sent to ${address}. Only you can approve.`,
    sendTotal: (amount: string, vat: 'inc' | 'ex' | 'none', collect: boolean) =>
      `${vat === 'inc' ? 'Total incl. VAT' : vat === 'ex' ? 'Subtotal excl. VAT' : 'Total'}: ${amount}. ${collect ? 'No freight: collection near Malmö.' : 'Freight is added in the quote, before you approve anything.'}`,
    consumerShort: [
      'Prices are shown incl. 25% VAT.',
      'Cancel or change free of charge until you approve the drawings. Nothing is built or charged before that.',
      'After approval, pieces made to your measurements cannot be returned under the 14-day right of withdrawal. The quote states any exception.',
    ],
    consumerMore: 'All terms for private buyers (withdrawal, delivery time, complaints, the seller)',
    handoffTitle: 'Is someone else placing the order?',
    handoffText: 'Send them the link. It carries the pieces, your marks and the choices. They fill in the invoice details and send the request.',
    notBuyer: 'Not the buyer? Copy the link to this order instead',
    gotoForm: 'Go to the order form',
    copyTo: 'Also send the quote and drawings to',
    copyToHint: 'For example the architect or designer who drew the pieces. Only the person ordering can approve.',
    markAddHint: 'position number, room or name',
    markHint: 'A mark is your own position number, room or name for a line. It is printed on the drawings, the order sheet and the label of the piece, and it travels in the order link. Up to 24 characters: letters, digits, spaces and . , : + _ / # -',
    invoiceTo: 'Invoice address or e-invoice ID (Peppol / GLN)',
    contact: 'Contact name',
    email: 'Email',
    phone: 'Phone',
    delivery: 'Delivery address',
    handover: 'Delivery or collection',
    deliver: 'Delivery',
    collect: 'We collect',
    deliverNote:
      'Freight is a separate line on the quote, at the carrier\'s price for your address.',
    collectNote: (flat: boolean) =>
      `No freight line. You collect near Malmö at a time we book together; the quote gives the place and the week. Pieces are handed over ${flat ? 'as labelled parts, wrapped' : 'assembled and wrapped'}, and we check them together when you collect.`,
    freightDeliver: 'Freight: separate line on the quote',
    freightCollect: 'Collection near Malmö: no freight',
    freightRow: 'Freight',
    freightRowValue: 'in the quote',
    collectRow: 'Collection near Malmö',
    totalBeforeFreight: 'Total incl. VAT, before freight',
    collectBtn: 'Collection near Malmö (no freight)',
    readyStrip: (date: string, collect: boolean, today: string, weeks: number, rush: boolean) =>
      rush
        ? `Faster production asked for: the quote states the date and the price. The usual time is about ${weeks} weeks from approved drawings.`
        : `About ${weeks} weeks from the day you approve the drawings${collect ? '' : ', plus delivery'}. Not before ${date}, even if you could approve today (${today}). First comes the quote with the drawings.`,
    nextSteps: (collect: boolean) => [collect ? 'We send a written quote with the dates and the collection week.' : 'We send a written quote with freight and dates.', 'You approve the quote and the drawings by replying to the quote, or say no at no cost.', 'We build, hand over and then send the invoice.'],
    blankOnly: 'Write something other than spaces here.',
    referenceHint: 'If your organisation requires a reference code on invoices, enter it here. It is copied to the quote and the invoice.',
    referenceHintPeppol: 'Public buyers usually need a reference code on the invoice (often a code for a person or unit). Add it here if you have it. It is copied to the quote and the invoice.',
    publicHint: 'Public sector: choose E-invoice (Peppol). A PDF is normally not accepted.',
    peppolUse: (id: string) => `Use ${id} (check with your finance office if you use a GLN)`,
    arrivalTitle: 'When the delivery arrives',
    arrival: [
      'Check the pallet before you sign. Have visible damage noted on the driver\'s waybill or handheld, and photograph it.',
      'Damage found after unpacking: tell us as soon as you can, with photos, by replying to the quote e-mail. Keep the pieces and the packaging until it is settled. Carriers want to hear within 7 days.',
      'Your statutory rights to complain about faults are not affected by this.',
    ],
    alsoPriced: 'Also priced in the quote',
    extraNames: { carryIn: 'carrying in', fixedDay: 'exact delivery day', rush: 'faster production', flatPack: 'flat-packed', edges: 'edges', matched: 'matching', cable: 'cable opening', feet: 'feet', sample: 'sample' } as Record<string, string>,
    loadLine: 'Not load tested yet, benches included. Tell us the heaviest object under More choices and the quote answers. The answer can be no.',
    heaviestOn: 'Which piece does it stand on?',
    heaviestOnHint: 'For example "one of the 400 × 400 × 1000" or your own mark. List other heavy objects here too.',
    accessDetails: 'Where should the pieces end up, and what is the narrowest way in?',
    accessDetailsHint: (base: string, height: number) => `Room and floor, narrowest door, lift size, steps.${base ? ` Your largest piece is ${base} mm, ${height} mm high.` : ''}`,
    contactPrivate: 'Your name',
    questions: 'Questions? Write them under Notes: the quote answers them. There is no e-mail address or phone number for questions yet: the seller\'s contact details come with the quote.',
    printDates: 'Dates given in this request',
    printOpening: (date: string) => `Exhibition opening or date needed: ${date}`,
    printReceiveBy: (date: string) => `Latest day you can receive the pieces: ${date}`,
    printDatesNote: 'These are your dates, not confirmed delivery dates. The quote confirms the dates.',
    printHandover: 'Handover',
    printDeliver: [
      'Delivery to your address. Freight is a separate line on the quote, at the carrier\'s price.',
      'This summary does not include freight.',
    ],
    printCollect: (flat: boolean) => [
      'Collection near Malmö at a booked time. No freight line.',
      `Pieces are handed over ${flat ? 'as labelled parts, wrapped' : 'assembled and wrapped'}. We check them together and both sign a handover receipt.`,
    ],
    printLook: 'Appearance, unless the quote says otherwise',
    printLookLines: [
      'Birch plywood BB/BB as graded: small knots, oval patches and some colour variation can show.',
      'Grain runs vertically on the sides and front to back on the top.',
      'The panels of one piece can come from different sheets. Colour and grain are not matched between faces.',
      'Plywood edges show at the joints. Matching per piece is an option priced in the quote.',
    ],
    deadline: 'When do you need it?',
    deadlineField: 'Exhibition opening or date needed',
    receiveByField: 'Latest day you can receive the pieces',
    downloadsTitle: 'More files: drawings as SVG',
    dateMore: 'Latest delivery day, or delivery on an exact day',
    receivingHours: 'When is someone there to receive the delivery?',
    receivingHoursHint: 'For example "weekdays 10–18, not Mondays". It goes to the carrier with the booking. Add a name and phone number if someone else receives it.',
    receiveByHint: 'If you need time to install before the opening, give the last day that still works. We use it to check the timing and to plan if anything runs late. It is not a confirmed date: the quote confirms the dates.',
    receiveAfterOpening: 'This day is after the opening date. Please check the two dates.',
    installDays: (days: number) =>
      `That leaves ${days} working ${days === 1 ? 'day' : 'days'} between receiving the pieces and the opening (weekends and Swedish public holidays not counted).`,
    tight: (weeks: number) =>
      `That is sooner than our usual ${weeks} weeks. Send the order anyway: we will tell you whether we can make the date before anything is built.`,
    usual: (weeks: number) => `Planned production time is about ${weeks} weeks from approved drawings.`,
    approveBy: (date: string, weeks: number, deliver: boolean) =>
      deliver
        ? `With about ${weeks} weeks of production, the drawings must be approved before ${date}. How many days before depends on the delivery time, which the quote gives.`
        : `With about ${weeks} weeks of production, the drawings need your approval by ${date} at the latest.`,
    openingOnly:
      'This counts to the day the pieces leave the workshop. Delivery and installation come after that. Fill in the latest day you can receive the pieces, so the quote plans for your door and not for the opening.',
    notes: 'Notes',
    failed: 'The order could not be sent. Your details are still here: please try again in a moment.',
    sending: 'Sending…',
    send: 'Send order request',
    notBinding: 'Sending the request does not bind you to buy. What happens next:',
    privacy: 'We use these details only to handle this order.',
    doneEyebrow: 'Order received',
    doneHeading: 'Thank you.',
    doneBefore: 'Your reference is',
    doneAfter:
      'We check every order by hand and will email you drawings for approval. Nothing is built, and nothing is charged, before you approve them.',
    doneCount: (pieces: number, total: string) => `${pieces} ${pieces === 1 ? 'piece' : 'pieces'} · ${total} excl. VAT`,
    doneCountInc: (pieces: number, total: string) => `${pieces} ${pieces === 1 ? 'piece' : 'pieces'} · ${total} incl. VAT`,
    doneCountExempt: (pieces: number, total: string) => `${pieces} ${pieces === 1 ? 'piece' : 'pieces'} · ${total}, no VAT is charged`,
    unitEx: 'Unit price, excl. VAT',
    unitInc: 'Unit price, incl. VAT',
    vatView: 'Show prices',
    vatViewEx: 'excl. VAT',
    vatViewInc: 'incl. VAT',
    invoiceHow: 'How do you want the invoice?',
    invoiceOpts: { email: 'PDF by email', peppol: 'E-invoice (Peppol)', portal: 'Supplier portal', post: 'Paper by post' } as Record<string, string>,
    invoiceToBy: {
      email: 'Email address for invoices',
      peppol: 'Peppol ID or GLN',
      portal: 'Name of the portal, and your invoice address',
      post: 'Invoice postal address',
    } as Record<string, string>,
    invoiceHint: {
      email: 'A PDF invoice goes to this address after delivery. A shared address such as invoices@ or accounts@ works best.',
      peppol: 'Swedish Peppol IDs are usually 0007: followed by the 10-digit organisation number, without the hyphen. Some buyers use a GLN instead, written 0088: followed by 13 digits. Don\'t know it? Leave this empty: the quote asks for it, and it is only needed for the invoice. The organisation number above is required.',
      portal: 'Write which portal it is and whether we must be registered as a supplier before the order. Add the postal invoice address too.',
      post: 'A paper invoice is posted here after delivery. Add a reference person or cost centre in the reference field above if your office needs one.',
    } as Record<string, string>,
    packing: 'Assembled or flat-packed',
    packingOpts: { assembled: 'Assembled', flat: 'Flat-packed' } as Record<string, string>,
    packingNote: {
      assembled: 'Standard: glued joints with no visible fixings, delivered ready to use. Included in the price.',
      flat: 'Parts are cut, finished and labelled; you screw them together. The joints are then concealed screws instead of glue. The quote says whether your pieces can be made this way and what it does to the price.',
    } as Record<string, string>,
    access: 'How far should the carrier bring the pieces?',
    accessOpts: { kerb: 'To the street door (standard)', ground: 'Carried indoors, ground floor', upstairs: 'Carried indoors, stairs or lift' } as Record<string, string>,
    accessNote: {
      kerb: 'Standard for pallet freight: the driver unloads at the street door, or at the loading dock if you have one. You move the pieces in from there.',
      ground: 'Carrying in is an extra service from the carrier. Its price is a separate line in the quote, and you can still say no then.',
      upstairs: 'Carrying in is an extra service from the carrier. Its price is a separate line in the quote, and you can still say no then.',
    } as Record<string, string>,
    doneAccess: { kerb: 'Unloaded at the street door (standard)', ground: 'Carried indoors, ground floor (price in the quote)', upstairs: 'Carried indoors, stairs or lift (price in the quote)' } as Record<string, string>,
    zoneAsk: 'Include the five-digit postcode: freight is quoted from it.',
    zoneMissing: 'No Swedish postcode found yet (five digits, for example 411 05). Outside Sweden: send the request anyway, the quote answers whether we can deliver.',
    zoneFound: (postcode: string, zone: number) =>
      `Postcode ${postcode}: carrier zone ${zone} of 12, counted from Malmö in zone 2. The freight price for this zone is a separate line in the quote.`,
    exactDay: 'The delivery must arrive on exactly that day',
    exactDayHint: 'For example the build-up day of a fair, when the venue takes deliveries on one day only. A booked delivery day is an extra service from the carrier; its price is a separate line in the quote.',
    exactDayNeedsDate: 'Fill in the day under "Latest day you can receive the pieces" above. The request cannot be sent with this box ticked and no day.',
    exactDayOff: 'That day is a weekend or a public holiday. The quote says whether the carrier can deliver then.',
    approvalSoon: 'That is within a week, and the quote and the drawings have to reach you first. The quote says whether the date can be kept.',
    doneExactDay: (date: string) => `Delivery on exactly ${date} (price of the booked day in the quote)`,
    speed: 'Production time',
    speedOpts: { usual: (weeks: number) => `Usual time (about ${weeks} weeks)`, rush: () => 'Faster if possible' } as Record<string, (weeks: number) => string>,
    speedNote: {
      usual: 'Standard. Included in the price.',
      rush: 'We ask the workshop whether your pieces can be made sooner. The quote gives the earlier date and what it costs as a separate line, and you can still choose the usual time then.',
    } as Record<string, string>,
    doneRush: 'Faster than the usual time, if possible (date and price in the quote)',
    pauseNote: (from: string, to: string) =>
      `Between today and your date lies ${from} to ${to}, when many Swedish workshops and suppliers close for the summer. Our workshop's weeks for that year are not confirmed yet, so the usual production time may not hold. The quote gives the dates.`,
    allDrawings: 'Download all drawings in one file (SVG)',
    allDrawingsDxf: 'All drawings for CAD (DXF)',
    drawingsHint: 'SVG opens in a browser and prints. DXF opens in CAD programs at full size, 1 unit = 1 mm, with the outlines and the dimensions on separate layers.',
    termsTitle: 'Terms: payment, tolerances, price, changes',
    termsPrint: 'Terms',
    terms: (org: boolean, paymentDays: number | null, toleranceMm: number | null, validDays: number | null): string[] => [
      org
        ? `Payment: invoice after delivery, no advance payment. ${paymentDays ? `${paymentDays} days net.` : 'The number of days is stated in the quote.'}`
        : 'Payment: after you have received the pieces, by bank transfer against an invoice (bankgiro or account number on the invoice); card and Swish are not offered. The quote states how many days you have. Nothing is charged before you approve it.',
      `Sizes: built to the outer sizes you entered, in millimetres. ${toleranceMm ? `Permitted deviation ±${toleranceMm} mm.` : 'The permitted deviation (tolerance) is stated in the quote; it is not agreed with the workshop yet.'}`,
      `Price: the prices on this page are indicative. ${validDays ? `The quote holds its price for ${validDays} days.` : 'The quote states its price and how long it holds.'}`,
      'Changes: until you approve the drawings you can change sizes, finish and quantities. The price is recalculated and there is no change fee.',
      ...(org ? ['Your own terms: if your organisation buys on its own terms (for example ALOS 05), write that under Notes. The quote then follows them.'] : []),
    ],
    moreChoices: 'More choices: packing, edges, cable opening, feet, load, matching, sample',
    moreChoicesHint: 'All optional. The standard is already selected.',
    moreChoicesChanged: (n: number) => `${n} changed from standard`,
    allDrawingsTitle: (pieces: number) => `Sockel · dimension drawings for ${pieces} ${pieces === 1 ? 'piece' : 'pieces'} · all at the same scale, mm`,
    drawingLine: (line: number, qty: number) => `Line ${line} · ${qty} ×`,
    orderLink: 'Copy link to this order',
    sheet: {
      button: 'Order sheet for approval (with drawings)',
      hint: 'One file to print or save as PDF, with the prices, the drawings, the terms and the dates you filled in: for whoever has to say yes before the request is sent.',
      heading: 'Order sheet',
      title: (n: number) => (n === 1 ? '1 piece' : `${n} pieces`),
      columns: ['Piece', 'Qty', 'Unit price', 'Line price'] as [string, string, string, string],
      detail: (mm: number, finish: string, kg: number) => `${mm} mm birch plywood BB/BB, ${finish}, about ${kg} kg each`,
      subtotal: 'Subtotal excl. VAT',
      vat: (pct: number) => `VAT ${pct}%`,
      total: 'Total incl. VAT',
      totalExempt: 'Total',
      freight: ['Freight', 'not included, stated in the quote'] as [string, string],
      collect: ['Collection near Malmö', 'no freight'] as [string, string],
      lead: ['Production time', (weeks: number) => `about ${weeks} weeks from approved drawings`] as [string, (weeks: number) => string],
      weight: 'Calculated weight',
      weightValue: (kg: number) => `about ${kg} kg (worked out from the plywood, without packaging)`,
      notes: [
        'This page is made from the order on the site. It is not a quote and not an order: nothing has been sent to Sockel by making it.',
        'The prices are the site\'s estimates on the day below. Delivery is not included: it is a separate line on the quote, or nothing if you collect near Malmö. The quote confirms the price and the dates.',
        'The pieces are not load tested yet, so no load figure is given.',
      ],
      terms: 'Terms',
      request: 'For whom and for when',
      requestOrg: (name: string) => `Ordered for: ${name}`,
      requestRef: (ref: string) => `Reference or PO number: ${ref}`,
      seller: 'Seller',
      link: 'Open or change this order:',
      dated: (date: string) => `Made on the site on ${date}.`,
    },
    sellerPending: 'The seller\'s name, organisation number, address, phone and e-mail are given in the quote, before you approve anything. The business is not registered yet, so they are not on this page.',
    sellerIs: (line: string) => `Seller: ${line}.`,
    orderLinkCopied: 'Link copied',
    orderLinkHint: 'Not in the link: contact details, address, receiving hours, the way in, notes, the heaviest object, and which pieces get a cable opening.',
    orderLinkLoadedChoices: 'The choices below (delivery or collection, packing, dates) came with the link too.',
    orderLinkLoaded: 'This order was opened from a link. Check the pieces before you send it.',
    edges: 'Edges and corners',
    edgeOpts: { eased: 'Eased (standard)', round: 'Rounded, about 3 mm', chamfer: 'Chamfered, about 2 mm' } as Record<string, string>,
    edgeNote: {
      eased: 'Standard: the sharp edge is broken by hand sanding. Included in the price.',
      round: 'Every outer edge and corner is rounded with a router and sanded. The price is stated in the quote, and you can still say no then.',
      chamfer: 'Every outer edge gets a small 45° chamfer and is sanded. The price is stated in the quote, and you can still say no then.',
    } as Record<string, string>,
    cable: 'Cable opening',
    cableOpts: { none: 'None (standard)', base: 'Notch at the floor', top: 'Notch at the floor and hole in the top' } as Record<string, string>,
    cableNote: {
      none: () => 'Standard: no opening. For a lamp, a tablet or a screen on a piece, choose an opening so the piece still stands flat on the floor with the cable inside.',
      base: (w: number, h: number) => `A notch about ${w} mm wide and ${h} mm high at the floor edge, in the middle of one side (the back). The cable runs in under the piece. The price is stated in the quote, and you can still say no then.`,
      top: (w: number, h: number, d: number) => `The notch at the floor edge (about ${w} × ${h} mm, one side) and a round hole about ${d} mm through the top, in the middle: a plug passes through. Want the hole somewhere else? Write it under Notes. The price is stated in the quote, and you can still say no then.`,
    } as Record<string, (w: number, h: number, d: number) => string>,
    cablePieces: 'Which pieces get the opening?',
    cablePiecesHint: 'Leave empty for every piece in the order. Otherwise write for example "2 of the 400 × 400 × 1000" or the marks you gave the lines.',
    feet: 'Adjustable feet for an uneven floor',
    feetHint: 'Four screw feet under each piece, turned by hand until it stands level. They lift the piece a few millimetres, so a thin gap shows at the floor. The price per piece is stated in the quote, and you can still say no then.',
    copy: 'Download a copy (.txt)',
    copyHead: (ref: string, date: string) => [`Sockel: copy of your request ${ref}`, `Sent ${date}. This is not an order confirmation.`],
    copyFoot: 'Keep this file. The written quote is the next thing you receive from us.',
    placement: 'How does the object meet the top?',
    placementOpts: { unknown: 'Not sure yet', surface: 'Flat, over most of the top', points: 'On a few points or feet' } as Record<string, string>,
    sample: 'Send me a finish sample before I approve',
    sampleHint: 'A small piece of birch plywood in your chosen finish. Its price and postage are stated in the quote, and you can still say no then.',
    consumerTitle: 'Buying as a private person',
    consumer: [
      'Prices are shown incl. 25% VAT. Freight, if you choose delivery, is added in the quote before you approve anything.',
      'Every piece is made to your measurements. The 14-day right of withdrawal for online purchases does not apply to goods made to the buyer\'s specifications (lagen om distansavtal, 2 kap. 11 §). If every piece in your request is one of the sizes suggested on the site, unchanged, the quote states whether the right of withdrawal applies to it.',
      'You can change or cancel free of charge until you approve the drawings. Nothing is built or charged before that.',
      'The delivery time is agreed in the quote: the quote gives the date, counted from the production time shown on this page. It replaces the 30 days that apply when no time is agreed (konsumentköplagen).',
      'Your right to complain about faults (reklamation, konsumentköplagen) is not affected.',
      'If we cannot agree about a complaint, you can turn to Allmänna reklamationsnämnden (ARN), arn.se, which tries consumer disputes free of charge.',
    ],
    consumerAck: 'I understand that pieces made to my measurements cannot be returned under the right of withdrawal once I have approved the drawings. The quote states any exception.',
    doneRequest: 'Your request',
    doneChoices: 'Your choices',
    doneChoice: {
      handover: { deliver: 'Delivery to your address', collect: 'Collection near Malmö' },
      packing: { assembled: 'Assembled', flat: 'Flat-packed (to be confirmed in the quote)' },
      edges: { eased: 'Edges eased (standard)', round: 'Edges rounded, about 3 mm (price in the quote)', chamfer: 'Edges chamfered, about 2 mm (price in the quote)' },
      matched: 'Colour and grain matched per piece',
      cable: (kind: string, pieces: string) => `Cable opening: ${kind === 'top' ? 'notch at the floor and hole in the top' : 'notch at the floor'}, ${pieces || 'every piece'} (price in the quote)`,
      feet: 'Adjustable feet (price in the quote)',
      sample: 'Finish sample first',
      opening: (date: string) => `Opening or date needed: ${date}`,
      receiveBy: (date: string) => `Latest day to receive: ${date}`,
      heaviest: (kg: string) => `Heaviest object: ${kg} kg`,
      heaviestOn: (text: string) => `It stands on: ${text}`,
      accessDetails: (text: string) => `Where the pieces go and the way in: ${text}`,
      receivingHours: (when: string) => `Someone receives the delivery: ${when}`,
    } as {
      handover: Record<string, string>
      packing: Record<string, string>
      edges: Record<string, string>
      matched: string
      cable: (kind: string, pieces: string) => string
      feet: string
      sample: string
      opening: (date: string) => string
      receiveBy: (date: string) => string
      heaviest: (kg: string) => string
      heaviestOn: (text: string) => string
      receivingHours: (when: string) => string
      accessDetails: (text: string) => string
    },
    doneOpen: 'The quote will answer',
    doneOpenNone: 'Your request uses only standard choices. The quote confirms the price shown here and gives the dates.',
    reasons: {
      freight: 'Freight to your address',
      flatPack: 'Whether your pieces can be flat-packed, and the price',
      edges: 'The price of rounded or chamfered edges',
      matched: 'The price of matched colour and grain',
      cable: 'The price of the cable opening',
      feet: 'The price of adjustable feet, and whether they suit your pieces',
      load: 'Whether the build suits the weight you gave. The answer can be no.',
      sample: 'Price and postage of the sample',
      notes: 'What you wrote under Notes',
      tight: 'Whether your date can be met',
      carryIn: 'The price of carrying the pieces indoors',
      pause: 'Whether the summer closure affects your dates',
      rush: 'Whether the pieces can be made sooner, the date and the price',
      fixedDay: 'The price of a delivery booked for one exact day',
    } as Record<string, string>,
    consumerAcked: 'You ticked: "I understand that pieces made to my measurements cannot be returned under the right of withdrawal once I have approved the drawings. The quote states any exception."',
    doneNextTitle: 'What happens next',
    doneNext: [
      'Received: your request is in. We check it with the workshop.',
      'Quoted: you get a written quote with drawings: the confirmed price, any freight, and the dates.',
      'Approved: you approve the drawings or ask for changes. Nothing is cut before that.',
      'In production: the workshop builds the pieces.',
      'Ready: we tell you when the pieces are finished and agree the day with you.',
      'Handed over: delivery or collection as you chose. The invoice follows the terms in the quote.',
    ],
    doneKeep: 'Print this page or download the copy below. It is not an order confirmation.',
    back: 'Back to start',
    emptyHeading: 'Nothing here yet.',
    emptyText: 'Design a piece and add it to your order. It will be listed here.',
    choose: 'Choose a piece',
  },
}

type Dict = typeof en

const sv: Dict = {
  langName: 'Svenska',
  nav: { order: 'Beställning', addAnother: 'Lägg till fler möbler' },
  landing: {
    audience: 'För museer, gallerier, butiker, studior och studenter',
    headline: 'Möbler gjorda för att visa.',
    claim: 'En bättre standard för utställningar.',
    lede: 'Podier, bänkar, skåp och bord i plywood, byggda efter dina mått. Ange storlek, se priset, skicka förfrågan.',
    cta: 'Börja designa',
    heroAlt: 'Bokvägg och podium i plywood i en läshörna',
    choose: 'Välj möbel',
    go: 'Designa din →',
    from: (price: string, vat: string) => `Från ${price}${vat ? ` ${vat}` : ''}`,
    steps: [
      { title: 'Designa', text: 'Välj en möbel och ange bredd, djup och höjd i steg om 10 mm. Priset uppdateras direkt.' },
      { title: 'Beställ', text: 'Skicka designen till oss. Vi granskar den och återkommer med ritningar för godkännande.' },
      { title: 'Vi bygger', text: 'Tillverkas på beställning i plywood av vår verkstad och levereras färdig att använda.' },
    ],
    footer: 'Björkplywood BB/BB. Priserna är preliminära tills vi har bekräftat din beställning.',
    instTitle: 'Så beställer institutioner',
    inst: [
      { title: 'Utforma och se priset', text: 'Välj mått och yta. Priset visas direkt.' },
      { title: 'Skicka en förfrågan', text: 'Ange öppningsdatum om ni har ett, och er referens eller inköpsordernummer om ni använder det.' },
      { title: 'Offert', text: 'Vi skickar en skriftlig offert med bekräftat pris, leverans och leveranstid.' },
      { title: 'Ritningar', text: 'Vi skickar ritningar med alla mått. Inget byggs förrän ni har godkänt dem.' },
      { title: 'Tillverkning och leverans', text: 'Möbeln byggs i ett snickeri och levereras enligt offerten. Leverans sker till port eller lastkaj; inbärning kan läggas till.' },
      { title: 'Faktura', text: 'Vi skickar fakturan till den adress eller e-fakturaväg ni anger. Organisationer faktureras efter leverans, utan förskott. Antalet dagar står i offerten.' },
    ],
    serviceTitle: 'Tillverkning, överlämning och inköp',
    service: [
      {
        title: 'Tillverkning',
        lines: [
          'Varje möbel tillverkas på beställning i ett snickeri. Inget sågas förrän ni har godkänt ritningarna.',
          'Möblerna lämnar verkstaden monterade och inplastade.',
          'Utseendet följer sorteringen BB/BB, se Frågor. Matchning per möbel är ett tillval som prissätts i offerten.',
        ],
      },
      {
        title: 'Leverans eller hämtning',
        lines: [
          'Leverans: frakten står som en egen rad i offerten, till transportörens pris för er adress.',
          'Hämtning nära Malmö: ingen fraktrad. Vi bokar en tid, går igenom möblerna tillsammans och skriver båda under ett överlämningskvitto.',
          'Ni väljer på beställningssidan, och villkoren står i offerten.',
        ],
      },
      {
        title: 'Inköp som institution',
        lines: [
          'Ni får en skriftlig offert exkl. och inkl. moms, med totalen innan ni godkänner något.',
          'Tala om hur ni tar emot fakturor (leverantörsportal eller Peppol) och vilken referenskod som måste stå på fakturan.',
          'Ändringar kan begäras fram till att ni godkänner ritningarna; priset räknas om.',
        ],
      },
      {
        title: 'Köp som litet företag, studio eller privatperson',
        lines: [
          'Välj faktura som PDF via e-post på beställningssidan. Inget inköpsordernummer och ingen portal behövs.',
          'Privatpersoner ser priser inkl. moms på beställningssidan.',
          'Möbler som tillverkas efter dina egna mått har ingen ångerrätt på 14 dagar. Om varje möbel har ett av de föreslagna måtten, oförändrat, anger offerten om ångerrätten gäller. Beställningssidan säger det innan du skickar, och du kan avbeställa utan kostnad tills du godkänner ritningarna.',
        ],
      },
    ],
    forTitle: 'Vem är det för?',
    tabs: { galleries: 'Gallerier', shops: 'Butiker', designers: 'Arkitekter och formgivare', students: 'Studenter' },
    pageTitle: 'Displaymöbler i plywood efter mått',
    shopTitle: 'Skyltning för disken, hyllan och fönstret',
    shopText: 'En brygga lyfter små varor till en andra nivå på disken eller hyllan, och tre bryggor i olika höjd blir en trappa. En kub står på golvet, disken eller ett bord. Ange måtten efter er egen disk i steg om 10 mm och se priset direkt. Behöver ni flera likadana? Ange antalet innan ni lägger till i beställningen. Ett litet företag får fakturan som PDF via e-post, utan inköpsorder. På beställningssidan kan ni ange när någon är på plats och tar emot leveransen.',
    shopCta: 'Rita en brygga',
    shopCube: 'Eller en kub',
    galleryTitle: 'Podier efter verket',
    galleryText: 'Ange bredd, djup och höjd i steg om 10 mm och se priset innan ni kontaktar oss. Välj obehandlad björk om ni vill måla i galleriets väggfärg. Tre podier kan göras för att förvaras i varandra. Måste leveransen komma på mässans byggdag? Kryssa i det i förfrågan, så anger offerten priset.',
    galleryCta: 'Rita ett podium',
    galleryNest: 'Tre i varandra',
    gallerySample: 'Be om ett ytprov först',
    designerTitle: 'Du ritar. Kunden beställer.',
    designerText: 'Ange måtten, se priset och ladda ner ritningar för CAD. Skicka sedan en länk till kunden med möblerna, antalen och leveransvalen. Kunden kontrollerar och skickar själv förfrågan.',
    designerTake: 'Det här får du med dig, utan att skriva till oss:',
    designerList: [
      'En måttritning av varje möbel som SVG, som DXF i millimeter för CAD, och en 3D-modell (OBJ)',
      'Ett specifikationsblad per möbel, och ett beställningsblad med alla rader och priset',
      'Ditt eget positionsnummer eller rum på varje rad i beställningen: det skrivs ut på ritningarna och på möbelns etikett',
      'Ett ytprov med posten innan någon beställer',
    ],
    designerSample: 'Be om ett ytprov',
    designerCta: 'Börja med ett modellbord',
    designerPlinth: 'Eller ett podium',
    studentTitle: 'Examensutställning, eller liten budget',
    studentLines: (price, weeks) => [
      `Lägsta pris är obehandlad björk i 18 mm: du oljar eller målar själv. Ett podium 300 × 300 × 900 kostar ${price} inkl. moms.`,
      'Hämta nära Malmö så tillkommer ingen frakt. Du väljer det på beställningssidan.',
      'Ett set med tre podier i varandra förvaras och fraktas inuti det största.',
      `Räkna bakåt från vernissagen: planerad produktionstid är cirka ${weeks} veckor från godkända ritningar. Ange datumet på beställningssidan så visas sista dag att godkänna.`,
      'Betalar du själv? Välj "Privatperson": priserna visas inkl. moms, och villkoren för måttbeställda möbler visas innan du skickar. Du betalar med banköverföring mot faktura: inget kort och inget konto behövs. Om skolan betalar, välj "Organisation" och ange skolans fakturaadress och referens.',
      'Beställer ni som klass? Lägg allas möbler i en beställning och skriv ett namn på varje rad med "+ Lägg till eget nummer eller egen märkning". Dela länken till beställningen så att var och en kan kontrollera sin rad: en leverans, och en fraktrad att dela på.',
    ],
    studentCta: 'Börja med podiet med lägst pris',
    studentNest: 'Designa ett set i varandra',
    trustTitle: 'Vad som är klart, och vad som inte är det än',
    trust: [
      {
        title: 'Klart',
        lines: [
          'Material: björkplywood, sortering BB/BB på båda sidor, i 18, 21 eller 24 mm.',
          'Utseende: fibrerna går lodrätt på sidorna och framifrån och bakåt på toppen. Lagningar och färgskillnader hör till sorteringen. Ytorna matchas bara om ni beställer det.',
          'Pris: visas exkl. och inkl. moms medan ni utformar. Den skriftliga offerten är den som gäller.',
          'Inget sågas förrän ni har godkänt ritningarna.',
        ],
      },
      {
        title: 'Inte än',
        lines: [
          'Belastning: inget belastningsprov är gjort, så vi anger ingen siffra i kg. Tala om det tyngsta föremålet så svarar vi i offerten. Svaret kan bli nej.',
          'Bänkar: samma sak gäller sittmöbler. Spännvidder och tjocklekar är preliminära tills de är provade.',
          'Leveranstid och frakt: står i offerten, när verkstaden och transportören har lämnat sina uppgifter skriftligt.',
          'Måttolerans: står i offerten.',
          'Levererade projekt: inga att visa än.',
        ],
      },
    ],
    foldHint: 'Visa',
    faqTitle: 'Frågor',
    faq: [
      {
        q: 'Vad är björkplywood BB/BB, och hur ser den ut?',
        a: 'BB/BB är en vanlig kvalitet för björkplywood. Båda sidor har kvalitet BB. Ytan är slät och jämn, med viss naturlig färgvariation. Små friska kvistar och prydliga ovala lagningar i fanéret kan synas.',
      },
      {
        q: 'Matchar sidorna på en möbel varandra i färg och ådring?',
        a: 'Inte som standard. Fibrerna går lodrätt på sidorna och framifrån och bakåt på toppen. Delarna till en möbel kan komma från olika skivor, så färg och ådring kan skilja sig mellan sidorna, och plywoodkanterna syns i fogarna. Vill du ha sidorna matchade per möbel, skriv det i förfrågan så visar offerten vad det kostar.',
      },
      {
        q: 'Vilka ytor kan jag välja?',
        a: 'Klar olja, vitbets, gråbets eller svartbets, eller obehandlad om du vill olja eller måla själv. Klar olja behåller björkens ljusa färg. Betsen låter ådringen synas igenom. Färgen kan variera något mellan skivor.',
      },
      {
        q: 'Vilka mått kan jag beställa?',
        a: 'Du väljer bredd, djup och höjd inom de gränser som visas för varje möbel. Behöver du ett mått utanför gränserna, skicka en förfrågan så tittar vi på det.',
      },
      {
        q: 'Hur är ett podium byggt, och kommer det monterat?',
        a: 'Ett podium är en låda, öppen i botten, med stumfogar och inga synliga förbindningar på utsidan. Det levereras monterat. Ungefärlig vikt för din design visas vid priset.',
      },
      {
        q: 'Hur mycket tål möblerna?',
        a: 'Möblerna är inte belastningsprovade än, så vi anger ingen siffra. Berätta vad som ska stå på möbeln, vad det väger och hur det står mot skivan, så tar vi med det i ritningarna.',
      },
      {
        q: 'Hur lång är leveranstiden?',
        a: 'Leveranstiden bekräftas med din beställning. Ange öppningsdatum i förfrågan, så svarar vi i offerten om vi hinner.',
      },
      {
        q: 'Hur sköter jag möblerna?',
        a: 'Torka av med en torr eller lätt fuktad trasa. Undvik stående vatten. Oljade ytor kan oljas om när de blivit slitna.',
      },
      {
        q: 'Kan jag ändra min beställning?',
        a: 'Ja, tills du har godkänt ritningarna. Efter godkännande kan ändringar påverka pris och leveranstid.',
      },
      {
        q: 'Vem mäter, och hur kommer möblerna in i rummet?',
        a: 'Du anger yttermåtten och vi tillverkar efter dem, så mät platsen, dörrarna och hissen innan du skickar förfrågan. Ritningen och specifikationen som du kan ladda ner visar yttermåtten och den beräknade vikten. Leverans sker till lastkaj eller port om du inte väljer inbärning på beställningssidan. Hämtar du nära Malmö tar du med egen transport: beställningssidan anger den största och den tyngsta möbeln.',
      },
    ],
  },
  sample: {
    eyebrow: 'Ytprov',
    heading: 'Se ytan innan du beställer',
    lede: 'En liten bit björkplywood med den ytbehandling du funderar på, skickad med post. Kryssa i de ytor du vill se. Vi svarar med pris och porto. Inget skickas eller debiteras innan du har sagt ja.',
    which: 'Vilka ytbehandlingar?',
    pickOne: 'Kryssa i minst en ytbehandling.',
    name: 'Namn',
    organisation: 'Galleri, företag eller skola',
    email: 'E-post',
    address: 'Postadress för proverna',
    addressHint: 'Används bara för att skicka proverna.',
    notes: 'Något mer',
    optional: 'valfritt',
    send: 'Be om ytprover',
    sending: 'Skickar…',
    failed: 'Förfrågan kunde inte skickas. Kontrollera anslutningen och försök igen.',
    doneHeading: 'Förfrågan om ytprov skickad',
    doneText: (ref) => `Din referens är ${ref}. Vi svarar via e-post med pris och porto för proverna. Inget skickas eller debiteras innan du har godkänt.`,
    doneAsked: 'Du bad om',
    doneCopy: 'Ladda ner en kopia av förfrågan',
    back: 'Fortsätt designa',
    backLink: 'Tillbaka till möblerna',
    copyHead: 'Sockel · förfrågan om ytprov',
    copyFinishes: 'Önskade ytbehandlingar',
    copyNext: 'Pris och porto: anges i vårt svar. Inget skickas eller debiteras innan du har godkänt.',
    configLink: 'Osäker på ytan? Be om ett ytprov',
    orderLink: 'Vill du bara se en yta först? Be om ett ytprov',
  },
  products: {
    podium: { name: 'Podium', tagline: 'Utställningspodium, öppet i botten' },
    bench: { name: 'Bänk', tagline: 'Sits på två gavlar med sarg' },
    cabinet: { name: 'Utställningsskåp', tagline: 'Öppet skåp med fasta hyllor' },
    table: { name: 'Utställningsbord', tagline: 'Bord för böcker, föremål, trycksaker och modeller, från lågt modellbord till arbetshöjd' },
    cube: { name: 'Displaykub', tagline: 'Öppen låda för golv, disk eller bord' },
    riser: { name: 'Displaybrygga', tagline: 'Låg brygga för disk, hylla eller bord: lyfter små föremål till en andra nivå' },
  },
  finishes: {
    birch: 'Björk, klar olja',
    white: 'Björk, vitbets',
    grey: 'Björk, gråbets',
    black: 'Björk, svartbets',
    raw: 'Björk, obehandlad (slipad)',
  },
  config: {
    width: 'Bredd',
    length: 'Längd',
    depth: 'Djup',
    height: 'Höjd',
    inMm: (label) => `${label} i millimeter`,
    presets: 'Vanliga mått',
    presetsHint: 'En utgångspunkt: alla mått går att ändra.',
    outOfRange: 'Behöver du ett mått utanför gränserna? Lägg till närmaste mått och skriv det mått du behöver under "Meddelande" i förfrågan. Vi svarar med en offert.',
    sets: 'Set',
    setName: {
      steps: (w: number, d: number, _h: number) => `Tre höjder: ${w} × ${d} × 600 / 900 / 1200`,
      three: (w: number, d: number, h: number) => `Tre lika: 3 × ${w} × ${d} × ${h}`,
      riserSteps: (w: number, d: number, _h: number) => `Tre nivåer: ${w} × ${d} × 100 / 150 / 200`,
    },
    nestName: (sizes) => `Tre i varandra: ${sizes}`,
    nestHint: (mm) =>
      `Tre i varandra: varje podium förvaras och fraktas inuti det närmast större, med cirka ${mm} mm luft på varje sida. Spelrummet bekräftas med ritningarna.`,
    nestUnavailable: (min, minHeight) =>
      `Ett set med tre i varandra kräver att det största podiet är minst ${min} × ${min} mm och ${minHeight} mm högt, och högst 900 mm brett och djupt (större podier har en inre ribba).`,
    priceLabelInc: (pct) => `Uppskattat pris, inkl. ${pct} % moms`,
    priceEx: (amount) => `${amount} exkl. moms · frakt tillkommer`,
    lowest: (amount) => `Lägsta pris för det här måttet: obehandlad, 18 mm, ${amount}`,
    setsHintRiser: 'Lägger tre bryggor med samma bredd och djup i din beställning i ett steg, i den tjocklek och ytbehandling du valt här. Priset är summan av de tre. Du kan ändra eller ta bort var och en i beställningen.',
    setsHint: 'Lägger tre podier i beställningen på en gång, i den tjocklek och yta du har valt här. Priset är summan av de tre. Du kan ändra eller ta bort var och en i beställningen.',
    leadTime: (weeks: number) => `Planerad produktionstid: cirka ${weeks} veckor från godkända ritningar. Offerten bekräftar tiden för din beställning.`,
    leadDate: (date: string) => `Godkänt i dag skulle det bli omkring ${date}.`,
    objectHeight: 'Föremålets höjd (valfritt)',
    objectHint: (h) => `Ovansidan är ${h} mm över golvet. Ange föremålets höjd för att se var dess mitt och topp hamnar.`,
    objectResult: (centre, top) =>
      `På det här podiet hamnar föremålets mitt ${centre} mm över golvet och dess topp på ${top} mm. Jämför med figuren i vyn.`,
    thickness: 'Plywoodtjocklek',
    finish: 'Material och ytbehandling',
    priceLabel: 'Uppskattat pris, exkl. moms',
    priceIncl: (amount, pct) => `${amount} inkl. ${pct} % moms · frakt tillkommer`,
    priceLabelExempt: 'Uppskattat pris',
    weight: (kg) => `Väger cirka ${kg} kg`,
    priceExempt: 'Ingen moms debiteras · frakt tillkommer',
    demo: 'Preliminärt pris. Vi bekräftar det tillsammans med ritningarna.',
    includes: 'Ingår: plywood, sågning, fogar, vald ytbehandling, montering, emballage. Ingår inte: frakt (att hämta nära Malmö kostar inget) och tillval som prissätts i offerten.',
    measure: 'Yttermått på den färdiga möbeln, i steg om 10 mm. Mät platsen där den ska stå, och dörrarna och hissen på vägen.',
    downloads: 'Ritningar och specifikationsblad',
    add: 'Lägg till i beställning',
    updateLine: (line: number) => `Spara ändringen på rad ${line}`,
    addInstead: 'Lägg till som ny rad i stället',
    addMany: (n: number) => `Lägg till ${n} i beställningen`,
    qty: 'Antal',
    qtyLess: 'En färre',
    qtyMore: 'En till',
    qtyTotal: (n: number, unit: string, total: string) => `${n} × ${unit} = ${total}`,
    drawing: 'Ladda ner måttritning (SVG)',
    drawingShort: 'Ritning (SVG)',
    drawingDxfShort: 'CAD (DXF)',
    drawingDxf: 'Ladda ner för CAD (DXF, 1:1 i mm)',
    modelObj: '3D-modell (OBJ, i mm)',
    modelObjHint: 'En låda per skiva, i millimeter. OBJ är ett 3D-format i klartext som de flesta 3D- och CAD-program kan importera. Endast geometri.',
    drawingViews: { front: 'Framifrån', side: 'Från sidan', top: 'Ovanifrån' },
    drawingFooter: (t: number, finish: string) => `Yttermått i mm. ${t} mm björkplywood BB/BB, ${finish}. Gjord från din design på sajten, inte en verkstadsritning.`,
    finishNote: 'Olja och bets låter ådringen synas. Vill du ha en täckande målad färg, till exempel utställningsvitt, välj obehandlad och måla själv: målning erbjuds inte. Lackering erbjuds inte heller.',
    rawHint: 'Obehandlad: slipad, utan olja eller bets. Du ytbehandlar själv. Obehandlad björk får lätt fläckar, så hantera den med rena händer tills den är behandlad.',
    spec: {
      button: 'Ladda ner specifikation',
      hint: 'En fil med mått, material, vikt, pris med och utan moms och ritningen. Öppnas i webbläsaren och går att skriva ut eller spara som PDF: till en handledare, skolans kansli eller den som godkänner köpet.',
      heading: 'Specifikation',
      sizes: 'Yttermått (bredd × djup × höjd)',
      material: 'Material',
      materialValue: (mm: number) => `Björkplywood BB/BB, ${mm} mm`,
      finish: 'Ytbehandling',
      weight: 'Beräknad vikt',
      weightValue: (kg: number) => `cirka ${kg} kg (beräknad från plywooden, inte vägd)`,
      price: 'Beräknat pris',
      priceEx: 'Beräknat pris exkl. moms',
      priceInc: (pct: number) => `Beräknat pris inkl. ${pct} % moms`,
      time: 'Tillverkningstid',
      notes: [
        'Den här sidan är en specifikation gjord från designen på sajten. Den är ingen offert och ingen beställning.',
        'Priset är sajtens beräkning för en möbel den dag som anges nedan. Frakt ingår inte: den är en egen rad i offerten, och utgår vid hämtning nära Malmö. Offerten bekräftar pris och datum.',
        'Möblerna är inte belastningsprovade ännu, så ingen lastsiffra anges.',
      ],
      link: 'Öppna eller ändra designen:',
      dated: (date: string) => `Gjord på sajten den ${date}.`,
    },
    copy: 'Kopiera länk till designen',
    copied: 'Länken är kopierad',
    copyPrompt: 'Kopiera länken',
    figure: 'Person som skala',
    man: 'Man, 175 cm',
    woman: 'Kvinna, 165 cm',
    none: 'Ingen',
    hint: 'Dra för att rotera, även underifrån · scrolla för att zooma',
  },
  notes: (n) => {
    const [a = 0, b = 0] = n.values ?? []
    switch (n.id) {
      case 'rib':
        return `Sidor över ${a} mm får en invändig förstärkning som stöd för toppskivan.`
      case 'midSupport':
        return `Bänkar över ${a} mm får ett mittstöd.`
      case 'benchProvisional':
        return 'Bänkens spännvidder och tjocklekar är preliminära tills de har belastningsprovats.'
      case 'tableProvisional':
        return 'Bordets spännvidder är preliminära tills de har belastningsprovats.'
      case 'centreRail':
        return `Skivor djupare än ${a} mm får en tredje sarg under mitten.`
      case 'shelves':
        return `${a} ${a === 1 ? 'fast hylla' : 'fasta hyllor'}, cirka ${b} mm fritt mellan dem.`
      case 'cubeProvisional':
        return 'Gjord för att stå på golv, disk eller bord. Stapling och väggmontering är inte testade, så vi erbjuder det inte ännu.'
      case 'riserProvisional':
        return 'För små föremål på disk, hylla eller bord. Inte ett trappsteg eller en sittplats: den är inte belastningsprovad, så vi anger ingen lastsiffra. Öppen framtill, baktill och undertill.'
    }
  },
  order: {
    drawing: 'Ritning (SVG)',
    title: 'Beställning',
    eyebrow: 'Beställning',
    heading: 'Sammanställning',
    size: 'Mått',
    plywood: 'Plywood',
    finish: 'Ytbehandling',
    unit: 'Styckpris',
    weight: 'Vikt',
    weightEach: (kg) => `cirka ${kg} kg per styck`,
    weightTotal: (kg) =>
      `Beräknad vikt för beställningen: cirka ${kg} kg. Uträknad från plywooden, inte vägd, och utan emballage. Bra att veta när ni bokar bil eller lyfthjälp.`,
    handling: (pieces, base, baseHeight, tallest, tallestBase, heaviestKg) =>
      pieces === 1
        ? `En möbel: bottenyta ${base} mm, höjd ${baseHeight} mm, cirka ${heaviestKg} kg.`
        : `${pieces} möbler. Största bottenyta ${base} mm (${baseHeight} mm hög). Högsta ${tallest} mm (bottenyta ${tallestBase} mm). Tyngsta enskilda möbel cirka ${heaviestKg} kg.`,
    lineNo: (n) => `Rad ${n}:`,
    matched: 'Matcha färg och ådring mellan sidorna på varje möbel',
    matchedHint:
      'Standard är BB/BB som den är sorterad, utan matchning mellan sidorna. Matchning kräver oftast fler skivor och har därför ett eget pris. Kryssa i så anger offerten det priset på en egen rad innan ni godkänner något.',
    printMatched: 'Önskat i den här sammanställningen: färg och ådring matchas mellan sidorna på varje möbel. Priset för det står på en egen rad i offerten och ingår inte i summorna ovan.',
    notesHint: 'Ett mått utanför gränserna, en skiss ni vill skicka eller något annat som formuläret inte täcker: skriv det här så svarar vi i offerten.',
    heaviestObject: 'Tyngsta föremål som ska stå på en möbel (kg)',
    heaviestObjectHint:
      'Möblerna är inte belastningsprovade än, så vi anger ingen siffra. Om ni anger vikten kontrollerar vi konstruktionen mot den och svarar i offerten.',
    fewer: 'En färre',
    more: 'En till',
    qty: 'Antal',
    view: 'Ändra i 3D',
    remove: 'Ta bort',
    subtotal: 'Delsumma, exkl. moms',
    subtotalBeforeFreight: 'Delsumma, exkl. moms, före frakt',
    vat: (pct) => `Moms ${pct} %`,
    total: 'Totalt, inkl. moms',
    totalExempt: 'Totalt · ingen moms debiteras',
    demo: 'Preliminära priser som bekräftas tillsammans med ritningarna. Frakt offereras separat.',
    demoCollect: 'Preliminära priser som bekräftas tillsammans med ritningarna. Vid hämtning tillkommer ingen frakt.',
    print: 'Skriv ut eller spara som PDF',
    printMeta: (date) => `Prissammanställning från Sockel, utskriven ${date}. Inte en orderbekräftelse.`,
    printNoValidity: 'Priserna bekräftas tillsammans med ritningarna.',
    printValid: (date) => `Priserna gäller till och med ${date}.`,
    who: 'Vem beställer?',
    organisation: 'Företag eller organisation',
    private: 'Privatperson',
    privateNote: 'Du betalar när du har fått möblerna: vi skickar då en faktura som du betalar med banköverföring (bankgiro eller kontonummer står på fakturan). Kort och Swish erbjuds inte. Offerten anger hur många dagar du har på dig att betala.',
    optional: 'valfritt',
    orgNumber: 'Organisationsnummer',
    reference: 'Er referens eller inköpsordernummer',
    mark: 'Er märkning för raden',
    markShort: 'Märkning',
    markExample: 't.ex. P-03, Rum 2.14 eller ett namn',
    markAdd: 'Lägg till eget nummer eller egen märkning',
    splitLine: 'Ge varje möbel ett eget nummer',
    togetherTitle: 'Beställer ni tillsammans, till exempel som klass?',
    togetherText: 'Skicka länken så att var och en kan kontrollera sin rad. En person skickar förfrågan och får fakturan: kom överens om vem först, så att beställningen inte skickas två gånger.',
    doneCopyTo: (address) => `Offert och ritningar skickas även till ${address}. Bara ni kan godkänna.`,
    sendTotal: (amount, vat, collect) =>
      `${vat === 'inc' ? 'Totalt inkl. moms' : vat === 'ex' ? 'Delsumma exkl. moms' : 'Totalt'}: ${amount}. ${collect ? 'Ingen frakt: hämtning nära Malmö.' : 'Frakt läggs till i offerten, innan något godkänns.'}`,
    consumerShort: [
      'Priserna visas inkl. 25 % moms.',
      'Du kan ändra eller avbeställa utan kostnad tills du godkänner ritningarna. Inget byggs eller debiteras före det.',
      'Efter godkännandet kan möbler som tillverkats efter dina mått inte lämnas tillbaka med 14 dagars ångerrätt. Offerten anger eventuella undantag.',
    ],
    consumerMore: 'Alla villkor för privatpersoner (ångerrätt, leveranstid, reklamation, säljaren)',
    handoffTitle: 'Är det någon annan som beställer?',
    handoffText: 'Skicka länken. Den innehåller möblerna, era märkningar och valen. Mottagaren fyller i fakturauppgifterna och skickar förfrågan.',
    notBuyer: 'Är det någon annan som beställer? Kopiera länken till beställningen i stället',
    gotoForm: 'Gå till beställningsformuläret',
    copyTo: 'Skicka även offert och ritningar till',
    copyToHint: 'Till exempel arkitekten eller formgivaren som ritat möblerna. Bara beställaren kan godkänna.',
    markAddHint: 'positionsnummer, rum eller namn',
    markHint: 'En märkning är ert eget positionsnummer, rum eller namn för en rad. Den skrivs ut på ritningarna, beställningsbladet och möbelns etikett, och följer med i länken till beställningen. Högst 24 tecken: bokstäver, siffror, mellanslag och . , : + _ / # -',
    invoiceTo: 'Fakturaadress eller e-faktura-ID (Peppol / GLN)',
    contact: 'Kontaktperson',
    email: 'E-post',
    phone: 'Telefon',
    delivery: 'Leveransadress',
    handover: 'Leverans eller hämtning',
    deliver: 'Leverans',
    collect: 'Vi hämtar själva',
    deliverNote:
      'Frakten står som en egen rad i offerten, till transportörens pris för er adress.',
    collectNote: (flat) =>
      `Ingen fraktrad. Ni hämtar nära Malmö på en tid vi bokar tillsammans; offerten anger plats och vecka. Möblerna lämnas över ${flat ? 'som märkta delar, inplastade' : 'monterade och inplastade'}, och vi går igenom dem tillsammans vid hämtningen.`,
    freightDeliver: 'Frakt: egen rad i offerten',
    freightCollect: 'Hämtning nära Malmö: ingen frakt',
    freightRow: 'Frakt',
    freightRowValue: 'i offerten',
    collectRow: 'Hämtning nära Malmö',
    totalBeforeFreight: 'Totalt inkl. moms, före frakt',
    collectBtn: 'Hämtning nära Malmö (ingen frakt)',
    readyStrip: (date, collect, today, weeks, rush) =>
      rush
        ? `Snabbare tillverkning önskas: offerten anger datum och pris. Normal tid är cirka ${weeks} veckor från godkända ritningar.`
        : `Cirka ${weeks} veckor från den dag ritningarna godkänns${collect ? '' : ', plus leverans'}. Inte före den ${date}, även om godkännandet kom i dag (${today}). Först kommer offerten med ritningarna.`,
    nextSteps: (collect) => [collect ? 'Vi skickar en skriftlig offert med datum och hämtningsvecka.' : 'Vi skickar en skriftlig offert med frakt och datum.', 'Ni godkänner offert och ritningar genom att svara på offerten, eller tackar nej utan kostnad.', 'Vi bygger, lämnar över och skickar sedan fakturan.'],
    blankOnly: 'Skriv något annat än mellanslag här.',
    referenceHint: 'Om er organisation kräver en referenskod på fakturor, ange den här. Den förs över till offerten och fakturan.',
    referenceHintPeppol: 'Offentliga köpare behöver oftast en referenskod på fakturan (ofta en kod för person eller enhet). Ange den här om ni har den. Den förs över till offerten och fakturan.',
    publicHint: 'Offentlig sektor: välj E-faktura (Peppol). PDF godtas normalt inte.',
    peppolUse: (id) => `Använd ${id} (stäm av med ekonomiavdelningen om ni använder GLN)`,
    arrivalTitle: 'När leveransen kommer',
    arrival: [
      'Kontrollera pallen före kvittering. Låt chauffören anteckna synliga skador på fraktsedeln eller i handdatorn, och fotografera dem.',
      'Skador som upptäcks vid uppackning: meddela oss så snart som möjligt, med foton, genom att svara på offertmejlet. Spara möblerna och emballaget tills ärendet är löst. Transportörer vill ha besked inom 7 dagar.',
      'Den lagstadgade rätten att reklamera fel påverkas inte av detta.',
    ],
    alsoPriced: 'Prissätts också i offerten',
    extraNames: { carryIn: 'inbärning', fixedDay: 'exakt leveransdag', rush: 'snabbare tillverkning', flatPack: 'platt paket', edges: 'kanter', matched: 'matchning', cable: 'kabelöppning', feet: 'fötter', sample: 'ytprov' },
    loadLine: 'Möblerna är inte belastningsprovade än, det gäller även bänkarna. Ange det tyngsta föremålet under Fler val så svarar offerten. Svaret kan bli nej.',
    heaviestOn: 'Vilken möbel ska det stå på?',
    heaviestOnHint: 'Till exempel ”en av 400 × 400 × 1000” eller den egna märkningen. Skriv även andra tunga föremål här.',
    accessDetails: 'Var ska möblerna stå, och hur ser vägen in ut?',
    accessDetailsHint: (base, height) => `Rum och våning, smalaste dörr, hissens mått, trappsteg.${base ? ` Den största möbeln är ${base} mm, höjd ${height} mm.` : ''}`,
    contactPrivate: 'Ditt namn',
    questions: 'Frågor? Skriv dem under Meddelande så svarar offerten. Det finns ännu ingen e-postadress eller telefon för frågor: säljarens kontaktuppgifter står i offerten.',
    printDates: 'Datum i den här förfrågan',
    printOpening: (date) => `Utställningens öppning eller önskat datum: ${date}`,
    printReceiveBy: (date) => `Sista dag ni kan ta emot möblerna: ${date}`,
    printDatesNote: 'Det här är era datum, inte bekräftade leveransdatum. Offerten bekräftar datumen.',
    printHandover: 'Överlämning',
    printDeliver: [
      'Leverans till er adress. Frakten står som en egen rad i offerten, till transportörens pris.',
      'Den här sammanställningen innehåller inte frakt.',
    ],
    printCollect: (flat) => [
      'Hämtning nära Malmö på bokad tid. Ingen fraktrad.',
      `Möblerna lämnas över ${flat ? 'som märkta delar, inplastade' : 'monterade och inplastade'}. Vi går igenom dem tillsammans och skriver båda under ett överlämningskvitto.`,
    ],
    printLook: 'Utseende, om offerten inte anger annat',
    printLookLines: [
      'Björkplywood BB/BB som den är sorterad: små kvistar, ovala lagningar och viss färgvariation kan synas.',
      'Fibrerna går lodrätt på sidorna och framifrån och bakåt på toppen.',
      'Delarna till en möbel kan komma från olika skivor. Färg och ådring matchas inte mellan sidorna.',
      'Plywoodkanterna syns i fogarna. Matchning per möbel är ett tillval som prissätts i offerten.',
    ],
    deadline: 'När behövs möblerna?',
    deadlineField: 'Utställningens öppning eller önskat datum',
    receiveByField: 'Sista dag ni kan ta emot möblerna',
    downloadsTitle: 'Fler filer: ritningar som SVG',
    dateMore: 'Sista leveransdag, eller leverans en exakt dag',
    receivingHours: 'När finns någon på plats och tar emot leveransen?',
    receivingHoursHint: 'Till exempel ”vardagar 10–18, inte måndagar”. Uppgiften går till transportören med bokningen. Ange namn och telefon om någon annan tar emot.',
    receiveByHint: 'Om ni behöver tid för installation före öppningen, ange den sista dag som fungerar. Vi använder den för att kontrollera tidplanen och för att planera om något blir försenat. Det är inget bekräftat datum: offerten bekräftar datumen.',
    receiveAfterOpening: 'Den här dagen ligger efter öppningsdatumet. Kontrollera gärna de två datumen.',
    installDays: (days) =>
      `Det ger ${days} ${days === 1 ? 'arbetsdag' : 'arbetsdagar'} mellan mottagandet och öppningen (helger och svenska helgdagar räknas inte).`,
    tight: (weeks) =>
      `Det är tidigare än våra vanliga ${weeks} veckor. Skicka beställningen ändå: vi meddelar om vi hinner till datumet innan något byggs.`,
    usual: (weeks) => `Planerad produktionstid är cirka ${weeks} veckor från godkända ritningar.`,
    approveBy: (date, weeks, deliver) =>
      deliver
        ? `Med cirka ${weeks} veckors tillverkning måste ritningarna godkännas före den ${date}. Hur många dagar före beror på leveranstiden, som anges i offerten.`
        : `Med cirka ${weeks} veckors tillverkning behöver ritningarna vara godkända senast den ${date}.`,
    openingOnly:
      'Det här räknas till dagen då möblerna lämnar verkstaden. Leverans och installation kommer efter det. Fyll i sista dag för mottagande, så planerar offerten för mottagandet och inte för öppningen.',
    notes: 'Meddelande',
    failed: 'Beställningen kunde inte skickas. Uppgifterna finns kvar: försök igen om en stund.',
    sending: 'Skickar…',
    send: 'Skicka beställningsförfrågan',
    notBinding: 'Förfrågan är inte bindande. Så här går det till:',
    privacy: 'Vi använder uppgifterna enbart för att hantera den här beställningen.',
    doneEyebrow: 'Beställning mottagen',
    doneHeading: 'Tack.',
    doneBefore: 'Referensnummer:',
    doneAfter:
      'Vi granskar varje beställning för hand och mejlar ritningar för godkännande. Inget byggs och inget debiteras innan ritningarna är godkända.',
    doneCount: (pieces, total) => `${pieces} ${pieces === 1 ? 'möbel' : 'möbler'} · ${total} exkl. moms`,
    doneCountInc: (pieces, total) => `${pieces} ${pieces === 1 ? 'möbel' : 'möbler'} · ${total} inkl. moms`,
    doneCountExempt: (pieces, total) => `${pieces} ${pieces === 1 ? 'möbel' : 'möbler'} · ${total}, ingen moms debiteras`,
    unitEx: 'Styckpris, exkl. moms',
    unitInc: 'Styckpris, inkl. moms',
    vatView: 'Visa priser',
    vatViewEx: 'exkl. moms',
    vatViewInc: 'inkl. moms',
    invoiceHow: 'Hur vill ni ha fakturan?',
    invoiceOpts: { email: 'PDF via e-post', peppol: 'E-faktura (Peppol)', portal: 'Leverantörsportal', post: 'Pappersfaktura per post' },
    invoiceToBy: {
      email: 'E-postadress för fakturor',
      peppol: 'Peppol-ID eller GLN',
      portal: 'Portalens namn och er fakturaadress',
      post: 'Fakturaadress (post)',
    },
    invoiceHint: {
      email: 'En PDF-faktura skickas till adressen efter leverans. En gemensam adress som faktura@ eller ekonomi@ fungerar bäst.',
      peppol: 'Svenska Peppol-ID är oftast 0007: följt av organisationsnumret med 10 siffror, utan bindestreck. Vissa köpare använder i stället GLN, som skrivs 0088: följt av 13 siffror. Vet ni inte? Lämna tomt: offerten frågar efter det, och det behövs först till fakturan. Organisationsnumret ovan är obligatoriskt.',
      portal: 'Skriv vilken portal det gäller och om vi måste vara registrerade som leverantör före beställningen. Ange också fakturaadressen.',
      post: 'En pappersfaktura skickas hit efter leverans. Ange referensperson eller kostnadsställe i referensfältet ovan om er ekonomiavdelning kräver det.',
    },
    packing: 'Monterade eller i platt paket',
    packingOpts: { assembled: 'Monterade', flat: 'Platt paket' },
    packingNote: {
      assembled: 'Standard: limmade fogar utan synliga infästningar, levereras färdigt att använda. Ingår i priset.',
      flat: 'Delarna är sågade, ytbehandlade och märkta; ni skruvar ihop dem. Fogarna blir då dolda skruvar i stället för lim. Offerten säger om era möbler kan göras så och hur priset påverkas.',
    },
    access: 'Var ska möblerna lämnas?',
    accessOpts: { kerb: 'Till porten (standard)', ground: 'Inbärning, markplan', upstairs: 'Inbärning via trappa eller hiss' },
    accessNote: {
      kerb: 'Standard för pallgods: chauffören lossar vid porten, eller vid lastkajen om ni har en. Därifrån tar ni in möblerna själva.',
      ground: 'Inbärning är en tilläggstjänst hos transportören. Priset står som en egen rad i offerten och går att tacka nej till.',
      upstairs: 'Inbärning är en tilläggstjänst hos transportören. Priset står som en egen rad i offerten och går att tacka nej till.',
    },
    doneAccess: { kerb: 'Lossas vid porten (standard)', ground: 'Inbärning, markplan (pris i offerten)', upstairs: 'Inbärning via trappa eller hiss (pris i offerten)' },
    zoneAsk: 'Ta med postnumret (fem siffror): frakten offereras utifrån det.',
    zoneMissing: 'Inget svenskt postnummer hittat än (fem siffror, till exempel 411 05). Utanför Sverige: skicka förfrågan ändå, offerten svarar på om vi kan leverera.',
    zoneFound: (postcode, zone) =>
      `Postnummer ${postcode}: transportörens zon ${zone} av 12, räknat från Malmö i zon 2. Fraktpriset för zonen står som en egen rad i offerten.`,
    exactDay: 'Leveransen måste komma exakt den dagen',
    exactDayHint: 'Till exempel byggdagen på en mässa, när lokalen bara tar emot gods en viss dag. Bokad leveransdag är en tilläggstjänst hos transportören; priset står som en egen rad i offerten.',
    exactDayNeedsDate: 'Fyll i dagen under "Sista dag ni kan ta emot möblerna" ovan. Förfrågan kan inte skickas med rutan ikryssad utan dag.',
    exactDayOff: 'Den dagen är en helg eller helgdag. Offerten anger om transportören kan leverera då.',
    approvalSoon: 'Det är inom en vecka, och offerten och ritningarna måste hinna fram först. Offerten anger om datumet går att hålla.',
    doneExactDay: (date) => `Leverans exakt ${date} (pris för bokad dag i offerten)`,
    speed: 'Produktionstid',
    speedOpts: { usual: (weeks) => `Vanlig tid (cirka ${weeks} veckor)`, rush: () => 'Snabbare om möjligt' },
    speedNote: {
      usual: 'Standard. Ingår i priset.',
      rush: 'Vi frågar snickeriet om möblerna kan göras snabbare. Offerten anger det tidigare datumet och vad det kostar som en egen rad, och det går fortfarande att välja vanlig tid.',
    },
    doneRush: 'Snabbare än vanlig tid, om det går (datum och pris i offerten)',
    pauseNote: (from, to) =>
      `Mellan i dag och det önskade datumet ligger ${from} till ${to}, då många svenska snickerier och leverantörer har sommarstängt. Vårt snickeris veckor för det året är inte bekräftade än, så den vanliga produktionstiden kanske inte håller. Offerten anger datumen.`,
    allDrawings: 'Ladda ner alla ritningar i en fil (SVG)',
    allDrawingsDxf: 'Alla ritningar för CAD (DXF)',
    drawingsHint: 'SVG öppnas i webbläsaren och går att skriva ut. DXF öppnas i CAD-program i full storlek, 1 enhet = 1 mm, med konturer och mått på egna lager.',
    termsTitle: 'Villkor: betalning, toleranser, pris, ändringar',
    termsPrint: 'Villkor',
    terms: (org, paymentDays, toleranceMm, validDays) => [
      org
        ? `Betalning: faktura efter leverans, inget förskott. ${paymentDays ? `${paymentDays} dagar netto.` : 'Antalet dagar anges i offerten.'}`
        : 'Betalning: när du har fått möblerna, med banköverföring mot faktura (bankgiro eller kontonummer står på fakturan); kort och Swish erbjuds inte. Offerten anger hur många dagar du har på dig. Inget debiteras innan du har godkänt den.',
      `Mått: byggs efter de angivna yttermåtten, i millimeter. ${toleranceMm ? `Tillåten avvikelse ±${toleranceMm} mm.` : 'Tillåten avvikelse (tolerans) anges i offerten; den är inte avtalad med snickeriet än.'}`,
      `Pris: priserna på den här sidan är preliminära. ${validDays ? `Offertens pris gäller i ${validDays} dagar.` : 'Offerten anger sitt pris och hur länge det gäller.'}`,
      'Ändringar: fram till att ritningarna är godkända går det att ändra mått, ytbehandling och antal. Priset räknas om och det finns ingen ändringsavgift.',
      ...(org ? ['Era egna villkor: om er organisation köper på egna villkor (till exempel ALOS 05), skriv det under Meddelande. Offerten följer då dem.'] : []),
    ],
    moreChoices: 'Fler val: montering, kanter, kabelöppning, fötter, belastning, matchning, ytprov',
    moreChoicesHint: 'Allt är valfritt. Standard är redan valt.',
    moreChoicesChanged: (n) => `${n} val ${n === 1 ? 'ändrat' : 'ändrade'} från standard`,
    allDrawingsTitle: (pieces) => `Sockel · måttritningar för ${pieces} ${pieces === 1 ? 'möbel' : 'möbler'} · alla i samma skala, mm`,
    drawingLine: (line, qty) => `Rad ${line} · ${qty} ×`,
    orderLink: 'Kopiera länk till beställningen',
    sheet: {
      button: 'Beställningsblad för godkännande (med ritningar)',
      hint: 'En fil att skriva ut eller spara som PDF, med priser, ritningar, villkor och de datum som fyllts i: för den som ska säga ja innan förfrågan skickas.',
      heading: 'Beställningsblad',
      title: (n: number) => (n === 1 ? '1 möbel' : `${n} möbler`),
      columns: ['Möbel', 'Antal', 'Styckpris', 'Radpris'] as [string, string, string, string],
      detail: (mm: number, finish: string, kg: number) => `${mm} mm björkplywood BB/BB, ${finish}, cirka ${kg} kg styck`,
      subtotal: 'Delsumma exkl. moms',
      vat: (pct: number) => `Moms ${pct} %`,
      total: 'Summa inkl. moms',
      totalExempt: 'Summa',
freight: ['Frakt', 'ingår inte, anges i offerten'],
      collect: ['Hämtning nära Malmö', 'ingen frakt'],
      lead: ['Produktionstid', (weeks) => `cirka ${weeks} veckor från godkända ritningar`],
            weight: 'Beräknad vikt',
      weightValue: (kg: number) => `cirka ${kg} kg (beräknad från plywooden, utan emballage)`,
      notes: [
        'Den här sidan är gjord från beställningen på sajten. Den är varken en offert eller en beställning: inget har skickats till Sockel genom att den gjordes.',
        'Priserna är sajtens uppskattning den dag som anges nedan. Leverans ingår inte: den är en egen rad i offerten, och utgår vid hämtning nära Malmö. Offerten bekräftar pris och datum.',
        'Möblerna är inte belastningsprovade än, så ingen belastningssiffra anges.',
      ],
      terms: 'Villkor',
      request: 'För vem och till när',
      requestOrg: (name) => `Beställs för: ${name}`,
      requestRef: (ref) => `Referens eller inköpsordernummer: ${ref}`,
      seller: 'Säljare',
      link: 'Öppna eller ändra beställningen:',
      dated: (date: string) => `Gjord på sajten den ${date}.`,
    },
    sellerPending: 'Säljarens namn, organisationsnummer, adress, telefon och e-post anges i offerten, innan något godkänns. Företaget är inte registrerat än, så uppgifterna finns inte på den här sidan.',
    sellerIs: (line: string) => `Säljare: ${line}.`,
    orderLinkCopied: 'Länken är kopierad',
    orderLinkHint: 'Följer inte med i länken: kontaktuppgifter, adress, mottagningstider, vägen in, meddelande, tyngsta föremål och vilka möbler som får kabelöppning.',
    orderLinkLoadedChoices: 'Valen nedan (leverans eller hämtning, montering, datum) följde också med länken.',
    orderLinkLoaded: 'Beställningen öppnades från en länk. Kontrollera möblerna innan förfrågan skickas.',
    edges: 'Kanter och hörn',
    edgeOpts: { eased: 'Brutna (standard)', round: 'Rundade, cirka 3 mm', chamfer: 'Fasade, cirka 2 mm' },
    edgeNote: {
      eased: 'Standard: den vassa kanten bryts med handslipning. Ingår i priset.',
      round: 'Alla yttre kanter och hörn rundas med fräs och slipas. Priset anges i offerten och går att tacka nej till.',
      chamfer: 'Alla yttre kanter får en liten fas i 45° och slipas. Priset anges i offerten och går att tacka nej till.',
    },
    cable: 'Kabelöppning',
    cableOpts: { none: 'Ingen (standard)', base: 'Urtag vid golvet', top: 'Urtag vid golvet och hål i toppen' },
    cableNote: {
      none: () => 'Standard: ingen öppning. Ska en lampa, surfplatta eller skärm stå på möbeln? Välj en öppning, så står möbeln plant på golvet med kabeln inuti.',
      base: (w, h) => `Ett urtag cirka ${w} mm brett och ${h} mm högt vid golvkanten, mitt på en sida (baksidan). Kabeln går in under möbeln. Priset anges i offerten och går att tacka nej till.`,
      top: (w, h, d) => `Urtaget vid golvkanten (cirka ${w} × ${h} mm, en sida) och ett runt hål cirka ${d} mm genom toppen, i mitten: en stickpropp går igenom. Ska hålet sitta någon annanstans? Skriv det under Meddelande. Priset anges i offerten och går att tacka nej till.`,
    },
    cablePieces: 'Vilka möbler ska ha öppningen?',
    cablePiecesHint: 'Lämna tomt för alla möbler i beställningen. Skriv annars till exempel "2 av 400 × 400 × 1000" eller radernas märkningar.',
    feet: 'Ställbara fötter för ojämnt golv',
    feetHint: 'Fyra skruvfötter under varje möbel, som vrids för hand tills den står i våg. De lyfter möbeln några millimeter, så en smal springa syns vid golvet. Priset per möbel anges i offerten och går att tacka nej till.',
    copy: 'Ladda ner en kopia (.txt)',
    copyHead: (ref, date) => [`Sockel: kopia av din förfrågan ${ref}`, `Skickad ${date}. Det här är ingen orderbekräftelse.`],
    copyFoot: 'Spara filen. Den skriftliga offerten är nästa sak du får från oss.',
    placement: 'Hur står föremålet på toppskivan?',
    placementOpts: { unknown: 'Vet inte ännu', surface: 'Plant, över större delen av skivan', points: 'På några punkter eller fötter' },
    sample: 'Skicka ett ytprov innan jag godkänner',
    sampleHint: 'En liten bit björkplywood med vald ytbehandling. Pris och porto anges i offerten och går att tacka nej till.',
    consumerTitle: 'Köp som privatperson',
    consumer: [
      'Priserna visas inkl. 25 % moms. Frakt, om du väljer leverans, läggs till i offerten innan du godkänner något.',
      'Varje möbel tillverkas efter dina mått. Ångerrätten på 14 dagar vid köp på nätet gäller inte varor som tillverkats enligt köparens anvisningar (lagen om distansavtal, 2 kap. 11 §). Om varje möbel i din förfrågan är ett av måtten som föreslås på sajten, oförändrat, anger offerten om ångerrätten gäller för den.',
      'Du kan ändra eller avbeställa utan kostnad tills du godkänner ritningarna. Inget byggs eller debiteras före det.',
      'Leveranstiden avtalas i offerten: offerten anger datumet, räknat från produktionstiden som visas på den här sidan. Den ersätter de 30 dagar som gäller när ingen tid har avtalats (konsumentköplagen).',
      'Din rätt att reklamera fel (konsumentköplagen) påverkas inte.',
      'Om vi inte kommer överens om en reklamation kan du vända dig till Allmänna reklamationsnämnden (ARN), arn.se, som prövar konsumenttvister utan kostnad.',
    ],
    consumerAck: 'Jag förstår att möbler som tillverkats efter mina mått inte kan lämnas tillbaka med ångerrätt när jag har godkänt ritningarna. Offerten anger eventuella undantag.',
    doneRequest: 'Förfrågan',
    doneChoices: 'Valen',
    doneChoice: {
      handover: { deliver: 'Leverans till er adress', collect: 'Hämtning nära Malmö' },
      packing: { assembled: 'Monterade', flat: 'Platt paket (bekräftas i offerten)' },
      edges: { eased: 'Brutna kanter (standard)', round: 'Rundade kanter, cirka 3 mm (pris i offerten)', chamfer: 'Fasade kanter, cirka 2 mm (pris i offerten)' },
      matched: 'Färg och ådring matchas per möbel',
      cable: (kind, pieces) => `Kabelöppning: ${kind === 'top' ? 'urtag vid golvet och hål i toppen' : 'urtag vid golvet'}, ${pieces || 'alla möbler'} (pris i offerten)`,
      feet: 'Ställbara fötter (pris i offerten)',
      sample: 'Ytprov först',
      opening: (date) => `Utställningens öppning eller önskat datum: ${date}`,
      receiveBy: (date) => `Sista dag att ta emot: ${date}`,
      heaviest: (kg) => `Tyngsta föremål: ${kg} kg`,
      heaviestOn: (text) => `Det ska stå på: ${text}`,
      accessDetails: (text) => `Var möblerna ska stå och vägen in: ${text}`,
      receivingHours: (when) => `Någon tar emot leveransen: ${when}`,
    },
    doneOpen: 'Offerten svarar på',
    doneOpenNone: 'Din förfrågan har bara standardval. Offerten bekräftar priset som visas här och anger datumen.',
    reasons: {
      freight: 'Frakt till er adress',
      flatPack: 'Om möblerna kan levereras i platt paket, och priset',
      edges: 'Priset för rundade eller fasade kanter',
      matched: 'Priset för matchad färg och ådring',
      cable: 'Priset för kabelöppningen',
      feet: 'Priset för ställbara fötter, och om de passar möblerna',
      load: 'Om konstruktionen passar den angivna vikten. Svaret kan bli nej.',
      sample: 'Pris och porto för ytprovet',
      notes: 'Texten under Meddelande',
      tight: 'Om datumet går att hålla',
      carryIn: 'Priset för inbärning',
      pause: 'Om sommarstängningen påverkar de angivna datumen',
      rush: 'Om möblerna kan göras snabbare, datum och pris',
      fixedDay: 'Priset för leverans bokad till en exakt dag',
    },
    consumerAcked: 'Du kryssade i: "Jag förstår att möbler som tillverkats efter mina mått inte kan lämnas tillbaka med ångerrätt när jag har godkänt ritningarna. Offerten anger eventuella undantag."',
    doneNextTitle: 'Vad händer nu',
    doneNext: [
      'Mottagen: förfrågan har kommit in. Vi går igenom den med snickeriet.',
      'Offert: en skriftlig offert med ritningar kommer: bekräftat pris, eventuell frakt och datum.',
      'Godkänd: ritningarna godkänns, eller ändringar begärs. Inget sågas före det.',
      'I produktion: snickeriet bygger möblerna.',
      'Klar: vi meddelar när möblerna är färdiga och bestämmer dag tillsammans med beställaren.',
      'Överlämnad: leverans eller hämtning enligt valet ovan. Fakturan följer villkoren i offerten.',
    ],
    doneKeep: 'Skriv ut sidan eller ladda ner kopian nedan. Det är ingen orderbekräftelse.',
    back: 'Till startsidan',
    emptyHeading: 'Här är det tomt än så länge.',
    emptyText: 'Designa en möbel och lägg till den i beställningen, så visas den här.',
    choose: 'Välj möbel',
  },
}

const dictionaries = { en, sv }
export type Lang = keyof typeof dictionaries
/** A dictionary by language, for documents written in a language other than the page's (the customer's quote from the internal view). */
export const dictFor = (l: Lang) => dictionaries[l]
const KEY = 'sockel-lang'

/** `?lang=` wins, then the visitor's earlier choice, then the browser's language. */
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'en' || fromUrl === 'sv') return fromUrl
  try {
    const stored = window.localStorage.getItem(KEY)
    if (stored === 'en' || stored === 'sv') return stored
  } catch {
    // Storage unavailable: fall through to the browser's language.
  }
  return navigator.language.toLowerCase().startsWith('sv') ? 'sv' : 'en'
}

const LangContext = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({
  lang: 'en',
  t: en,
  setLang: () => {},
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang
    // A link with ?lang= must not undo the switch on reload: keep the parameter in step (session 30).
    const url = new URL(window.location.href)
    if (url.searchParams.has('lang') && url.searchParams.get('lang') !== lang) {
      url.searchParams.set('lang', lang)
      // URL writes a bare flag (?order, ?internal) as "order=": keep the address as it was written.
      window.history.replaceState(null, '', `${url.pathname}${url.search.replace(/=(&|$)/g, '$1')}${url.hash}`)
    }
    try {
      window.localStorage.setItem(KEY, lang)
    } catch {
      // The choice still holds for this page view.
    }
  }, [lang])
  return <LangContext.Provider value={{ lang, t: dictionaries[lang], setLang }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

/** The EN / SV switch shown in every header. */
export function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <span className="lang" role="group" aria-label="Language">
      {(Object.keys(dictionaries) as Lang[]).map((l) => (
        <button
          key={l}
          className={l === lang ? 'on' : ''}
          onClick={() => setLang(l)}
          lang={l}
          aria-label={dictionaries[l].langName}
          aria-pressed={l === lang}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </span>
  )
}

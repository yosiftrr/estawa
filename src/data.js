export const stages = [
  {
    number: '٠١',
    name: 'كِيمري',
    harvestWeek: '٣٠',
    texture: 'قاسي، أخضر، حموضة خفيفة',
    sweetness: '٢ / ٥',
    pairing: 'يُنتظر، لا يُؤكل بعد',
    image: 'media/cluster-on-tree.jpg',
    note: 'الحبة ما تزال تتكوّن على الشمروخ. نسجّلها في البطاقة ونتركها تُكمل نضجها.',
  },
  {
    number: '٠٢',
    name: 'خِلال',
    harvestWeek: '٣١',
    texture: 'مقرمش، أصفر، حلاوة نظيفة',
    sweetness: '٣ / ٥',
    pairing: 'قهوة عربية خفيفة',
    image: 'media/stage-khalal-yellow.jpg',
    note: 'أصفر ومقرمش، حلاوته صافية لا تلتصق. لمن يحب التمر طازجًا.',
  },
  {
    number: '٠٣',
    name: 'رُطَب',
    harvestWeek: '٣٢',
    texture: 'طري، شفاف، يذوب',
    sweetness: '٥ / ٥',
    pairing: 'يُقدَّم باردًا، لوحده',
    image: 'media/stage-rutab-pile.jpg',
    note: 'لحظة الذروة. طريٌّ شفاف يذوب، وعمره قصير، لذا يُقطف عند الطلب.',
  },
  {
    number: '٠٤',
    name: 'تَمر',
    harvestWeek: '٣٣',
    texture: 'كثيف، كراميل، يدوم',
    sweetness: '٤ / ٥',
    pairing: 'قهوة مرة، أو حشو',
    image: 'media/macro-dark-dates.jpg',
    note: 'اكتمل النضج وجفّت الحبة على كراميلها. هذا ما يدوم ويسافر.',
  },
]

export const products = [
  {
    tag: '٠٢ — خِلال',
    name: 'علبة الخلال',
    description: 'مقرمش وأصفر، حلاوته صافية. لمن يحب التمر طازجًا مع قهوة خفيفة.',
    price: '٨٩ ر.س',
    image: 'media/stage-khalal-yellow.jpg',
    imageAlt: 'خلال أصفر',
    orderLabel: 'اطلب الخلال',
  },
  {
    tag: '٠٣ — رُطَب · الأكثر طلبًا',
    name: 'علبة الرطب',
    description: 'طريٌّ شفاف يذوب. يُقطف عند الطلب ويُوصَل مبرّدًا، ويُؤكل في أيامه الأولى.',
    price: '١١٩ ر.س',
    image: 'media/stage-rutab-pile.jpg',
    imageAlt: 'رطب طري',
    orderLabel: 'اطلب الرطب',
    featured: true,
  },
  {
    tag: '٠٤ — تَمر',
    name: 'علبة التمر',
    description: 'كثيفٌ كراميلي يدوم معك. للقهوة المرة والحشو والضيافة اليومية.',
    price: '٧٩ ر.س',
    image: 'media/macro-dark-dates.jpg',
    imageAlt: 'تمر غامق',
    orderLabel: 'اطلب التمر',
  },
  {
    tag: '٠١–٠٤ — المجموعة',
    name: 'علبة المراحل الأربع',
    description: 'أربع علب صغيرة، لكل مرحلة بطاقتها. أجمل هدية لمن يحب أن يكتشف الفرق بنفسه.',
    price: '٢٤٩ ر.س',
    image: 'media/market-woven-baskets.jpg',
    imageAlt: 'سلال تمر',
    orderLabel: 'اطلب المجموعة',
  },
]

export const questions = [
  {
    question: 'ما الفرق بين الخلال والرطب والتمر؟',
    answer: 'هي مراحل نضج الحبة نفسها: الخلال أصفر ومقرمش، والرطب طريٌّ يذوب وحلاوته أعلى، والتمر جفّ فصار كثيفًا يدوم أطول.',
  },
  {
    question: 'كم يدوم الرطب؟',
    answer: 'عمر الرطب قصير، لذا نقطفه عند الطلب ونوصله مبرّدًا. احفظه في الثلاجة وكُله في أيامه الأولى.',
  },
  {
    question: 'كيف التوصيل والدفع؟',
    answer: 'نوصل إلى باب منزلك، والدفع عند الاستلام أو بالبطاقة. وعلبة الرطب تُوصَل مبرّدة.',
  },
  {
    question: 'هل تصلح علبة المراحل للإهداء؟',
    answer: 'نعم، صُنعت للإهداء أصلًا: أربع مراحل، لكلٍّ منها بطاقة حصادها وختمها.',
  },
]

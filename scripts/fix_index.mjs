import fs from 'fs';

const p = 'C:/Users/25061/Documents/ChatGPT/csctechltd.com/src/pages/index.astro';
let c = fs.readFileSync(p, 'utf8');

// Add image property to each featured review
c = c.replace(
  /badge: "Editor's Choice",\n    readTime: '5 min',/g,
  "badge: \"Editor's Choice\",\n    image: 'blender.jpg',\n    readTime: '5 min',"
);
c = c.replace(
  /badge: null,\n    readTime: '7 min',/g,
  "badge: null,\n    image: 'robot-vacuum.jpg',\n    readTime: '7 min',"
);
c = c.replace(
  /badge: 'Best Value',\n    readTime: '5 min',/g,
  "badge: 'Best Value',\n    image: 'yoga-mat.jpg',\n    readTime: '5 min',"
);
c = c.replace(
  /badge: null,\n    readTime: '6 min',/g,
  "badge: null,\n    image: 'coffee.jpg',\n    readTime: '6 min',"
);
c = c.replace(
  /badge: 'Our Pick',\n    readTime: '5 min',/g,
  "badge: 'Our Pick',\n    image: 'water-bottle.jpg',\n    readTime: '5 min',"
);
c = c.replace(
  /badge: null,\n    readTime: '5 min',\n  \},/g,
  "badge: null,\n    image: 'weighted-blanket.jpg',\n    readTime: '5 min',\n  },"
);

console.log('After additions:', (c.match(/image:/g) || []).length, 'image properties');

// Replace card image block with ProductImage component
const oldBlock = '            <div class="relative aspect-[16/10] overflow-hidden">\n              <div class={`absolute inset-0 bg-gradient-to-br ${review.gradient} group-hover:scale-105 transition-transform duration-500`}></div>\n              <div class="absolute inset-0 flex items-center justify-center">\n                <span class="text-8xl group-hover:scale-110 transition-transform duration-300 drop-shadow-lg">{review.emoji}</span>\n              </div>';

const newBlock = '            <ProductImage category={review.category} emoji={review.emoji} gradient={review.gradient} image={review.image} size="lg" />';

const count = (c.split(oldBlock)).length - 1;
console.log('Found', count, 'blocks to replace');

if (count > 0) {
  c = c.split(oldBlock).join(newBlock);
  console.log('Replaced successfully');
}

fs.writeFileSync(p, c, 'utf8');
console.log('File saved!');

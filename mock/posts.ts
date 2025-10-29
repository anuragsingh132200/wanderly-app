export type Post = {
  id: string;
  author: string;
  title: string;
  hashtags: string[];
};

export const POSTS: Post[] = [
  { id: 'p1', author: 'Anna', title: 'Sunset hike was incredible!', hashtags: ['Norway','Adventure'] },
  { id: 'p2', author: 'Raj', title: 'Found a hidden waterfall', hashtags: ['Iceland'] },
];



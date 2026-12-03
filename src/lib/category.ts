// タグからカテゴリ色のクラスを決める（Base.astro の .cat-* と対応）
export function categoryClass(tags: string[]): string {
  const t = tags.join(' ');
  if (/保護者|子ども|家庭教師|学習塾/.test(t)) return 'cat-orange';
  if (/韓国語/.test(t)) return 'cat-pink';
  if (/英語|英会話|スピーキング|Kimini|IELTS|英文/.test(t)) return 'cat-blue';
  if (/副業|プログラミング|Webデザイン|動画|SNS|キャリア|女性向け/.test(t)) return 'cat-purple';
  return 'cat-teal';
}

// カテゴリのアイコン名（CategoryIcon.astro と対応）
export function categoryIcon(tags: string[]): string {
  switch (categoryClass(tags)) {
    case 'cat-blue':
      return 'chat';
    case 'cat-orange':
      return 'users';
    case 'cat-purple':
      return 'play';
    case 'cat-pink':
      return 'heart';
    default:
      return 'book';
  }
}

// カテゴリの表示名
export function categoryLabel(tags: string[]): string {
  switch (categoryClass(tags)) {
    case 'cat-blue':
      return '英語・英会話';
    case 'cat-orange':
      return '保護者向け';
    case 'cat-purple':
      return 'スキル・副業';
    case 'cat-pink':
      return '語学';
    default:
      return '資格・学び直し';
  }
}

export function IconSelection(category: string): string{
    if(category == 'beauty'){
      return '/assets/beauty.png';
    }
    else if(category == 'groceries'){
      return '/assets/groceries.png';
    }
    else if(category == 'fragrances'){
      return '/assets/frag.png';
    }
    else if(category == 'furniture'){
      return '/assets/furniture.png';
    }
    else{
      return '';
    }
}

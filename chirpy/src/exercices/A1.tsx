// function post({ content }) {
//   return <div class="post">{content}</div>;
// }

interface PostProps {
  content: string;
}

export function Post({ content }: PostProps) {     // 1. PascalCase
  return <div className="post">{content}</div>;    // 2. className
}
// 1.post declare mais jamais utilisé
// 2. content a un type implicite any, il faut precise les propriétés.
// 3. class devient className en JSX
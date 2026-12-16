/*
 * Exercice 2.6
 *
 * Code qui ment : {count && <Badge count={count} />}
 *
 * Question : pourquoi la page affiche-t-elle « 0 » quand count vaut zéro ?
 *
 * Solution : l'expression && renvoie son opérande de gauche quand il est faux.
 * Ici, elle renvoie le nombre 0, que React affiche. On teste explicitement
 * que le compte est supérieur à zéro.
 */
interface BadgeProps {
  count: number;
}

function Badge({ count }: BadgeProps) {
  return <span className="badge">{count}</span>;
}

interface NotificationBadgeProps {
  count: number;
}

export function NotificationBadge({ count }: NotificationBadgeProps) {
  return <>{count > 0 && <Badge count={count} />}</>;
}

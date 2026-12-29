import styles from "./robot.module.css";

export type RobotState =
  | "idle" | "greeting" | "hover" | "listening" | "thinking"
  | "speaking" | "happy" | "working" | "peeking" | "error";

// Each pose uses the same ceramic shell. The state also drives the eyelids,
// shoulders and visor so the launcher and conversation always match.
export function RobotMascot({ state, faceOnly = false }: { state: RobotState; faceOnly?: boolean }) {
  return (
    <span aria-hidden="true" data-robot={state} className={faceOnly ? styles.avatar : styles.robot}>
      <span className={styles.assembly}>
        {!faceOnly && (
          <>
            <span className={styles.body} />
            <span className={styles.arm} />
          </>
        )}
        <span className={styles.head}>
          <span className={styles.eyes}><i /><i /></span>
          {(state === "thinking" || state === "speaking" || state === "working") && (
            <span className={styles.signal}><i /><i /><i /></span>
          )}
        </span>
        {state === "peeking" && <span className={styles.hands} />}
      </span>
    </span>
  );
}

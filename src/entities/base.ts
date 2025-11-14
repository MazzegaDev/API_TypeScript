export default abstract class BaseEnity {
    toJSON(): Record<string, unknown> {
        return { ...(this as Record<string, unknown>) };
    }
}

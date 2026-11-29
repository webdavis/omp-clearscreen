type Handler = (event: object, context: object) => unknown;
type Command = { handler: (args: string, context: object) => unknown };

export class OmpSpy {
  private readonly handlers = new Map<string, Handler>();
  private readonly commands = new Map<string, Command>();

  on(name: string, handler: (event: never, context: never) => unknown): void {
    this.handlers.set(name, handler as Handler);
  }

  registerCommand(name: string, command: { handler: (args: string, context: never) => unknown }): void {
    this.commands.set(name, command as Command);
  }

  startSession(context: object): unknown {
    return this.handlers.get("session_start")?.({}, context);
  }

  switchSession(context: object): unknown {
    return this.handlers.get("session_switch")?.({}, context);
  }

  branchSession(context: object): unknown {
    return this.handlers.get("session_branch")?.({}, context);
  }

  runCommand(name: string, context: object): unknown {
    return this.commands.get(name)?.handler("", context);
  }
}

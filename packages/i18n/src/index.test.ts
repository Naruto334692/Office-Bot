import { describe, expect, it } from "vitest";
import { createTranslator, en, resolveLanguage, ru, t, zh } from "./index.ts";

describe("translations", () => {
  it("has exactly the same keys, nonempty text, and interpolation names", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(zh).sort());
    expect(Object.keys(en).sort()).toEqual(Object.keys(ru).sort());
    for (const key of Object.keys(zh) as (keyof typeof zh)[]) {
      expect(zh[key].trim()).not.toBe("");
      expect(en[key].trim()).not.toBe("");
      expect(ru[key].trim()).not.toBe("");
      expect(en[key].match(/\{\w+\}/g)?.sort()).toEqual(zh[key].match(/\{\w+\}/g)?.sort());
      expect(ru[key].match(/\{\w+\}/g)?.sort()).toEqual(en[key].match(/\{\w+\}/g)?.sort());
    }
  });

  it.each([
    ["system", "zh-CN", "zh"],
    ["system", "zh-Hant-TW", "zh"],
    ["system", "ZH_hk", "zh"],
    ["system", "en-US", "en"],
    ["system", "ru-RU", "ru"],
    ["system", "RU", "ru"],
    ["system", "ja-JP", "en"],
    ["system", "", "en"],
    ["zh", "en-US", "zh"],
    ["en", "zh-CN", "en"],
    ["ru", "en-US", "ru"],
  ] as const)("resolves %s with %s to %s", (setting, locale, expected) => {
    expect(resolveLanguage(setting, locale)).toBe(expected);
  });

  it("binds a language without changing another caller", () => {
    const chinese = createTranslator("zh");
    const english = createTranslator("en");
    const russian = createTranslator("ru");
    expect(chinese("tray.quit")).toBe("退出");
    expect(english("tray.quit")).toBe("Quit");
    expect(russian("tray.quit")).toBe("Выйти");
    expect(russian("language.ru")).toBe("Русский");
    expect(russian("welcome.progress", { step: 2, total: 5 })).toBe("Шаг 2 из 5");
    expect(russian("models.testFailed")).toBe("Connection failed: {reason}");
    expect(chinese("welcome.progress", { step: 0, total: 5 })).toBe("第 0 步，共 5 步");
    expect(t("welcome.progress", { step: 2, total: 5 })).toBe("Step 2 of 5");
  });

  it("translates safety controls without weakening their warnings", () => {
    const russian = createTranslator("ru");
    expect(russian("permissions.strictSandbox")).toBe("Строгая изоляция команд");
    expect(russian("permissions.strictSandboxNote")).toContain("не предлагается");
    expect(russian("docker.risk")).toContain("Высокие привилегии");
    expect(russian("docker.mac")).toContain("каждый раз");
    expect(russian("yolo.keepsSafety")).toContain("изолированной среде");
    expect(russian("yolo.windowsDisclosure")).toContain("запускаются напрямую");
    expect(russian("approval.countdown", { time: "00:30" })).toContain("00:30");
    expect(russian("audit.title")).toBe("Журнал действий");
    expect(russian("permissions.category.run_command")).toBe("Выполнять команды");
    expect(russian("audit.kind.grant.created")).toBe("Разрешение сохранено");
    expect(russian("yolo.keepsList")).toContain("Повышение привилегий");
    expect(russian("yolo.keepsList.windows")).toContain("Всегда запрещено");
    expect(
      russian("permissions.sandboxRememberedSummary", {
        count: 2,
        writes: 1,
        local: 1,
        system: 0,
      }),
    ).toContain("Правил: 2");
    expect(russian("approval.taskWebsiteHint")).toContain("общедоступные запросы GET");
    expect(russian("permissions.yoloWindowsNotConsented")).toContain("Согласие не дано");
    expect(russian("tool.status.waitingFolder", { bot: "Pi" })).toContain("Pi");
    expect(russian("ssh.unsupportedPlatform")).toContain("только в macOS");
    expect(russian("isolation.reason.windows_unisolated")).toContain("подтверждения");
    expect(russian("execution.inputUncertain")).toContain("не подтверждено");
  });


  it("translates independent review evidence and delegated work without overstating acceptance", () => {
    const russian = createTranslator("ru");
    expect(russian("agentReview.noFindings")).toContain("не означает");
    expect(russian("agentReview.noPass")).toContain("а не общее заключение");
    expect(russian("agentReview.historyNotWorkspaceProof")).toContain("не доказывают");
    expect(russian("agentReview.coverage", { files: 4, findings: 2 })).toContain("4");
    expect(russian("agentWork.planHint")).toContain("без изменения файлов");
    expect(russian("agentWork.interrupted")).toContain("мог изменить файлы");
    expect(russian("agentWork.proofNote")).toContain("не считаются пройденными");
    expect(russian("agentWork.workspaceUnavailable")).toContain("Git-репозиторий");
    expect(russian("agentWork.restoreSelected", { count: 3 })).toContain("3");
  });

  it("keeps explicit confirmation and no-automatic-retry language in drafts and search", () => {
    const russian = createTranslator("ru");
    expect(russian("draft.calendar.confirmation")).toContain("подтвердите");
    expect(russian("draft.calendar.status.unknown")).toContain("автоматической повторной попытки не будет");
    expect(russian("draft.status.unknown")).toContain("автоматической повторной отправки не будет");
    expect(russian("draft.error.uncertain")).toContain("не отправить повторно");
    expect(russian("draft.calendar.userNote", { name: "Личный" })).toContain("Личный");
    expect(russian("search.disclosure", { provider: "Bing" })).toContain("Bing");
    expect(russian("search.note")).toContain("подтвердить");
    expect(russian("capabilities.builtinOverlap", { capabilities: "Файлы" })).toContain("Файлы");
  });

  it("translates the desktop setup lifecycle and tool names", () => {
    const russian = createTranslator("ru");
    expect(russian("setup.disconnected")).toContain("Фоновая служба отключена");
    expect(russian("tool.web_search")).toBe("Поиск в интернете");
    expect(russian("tool.connector_call")).toContain("подключённого приложения");
    expect(russian("tool.calendar_create_event")).toContain("календаря");
  });


  it("translates team import and export while preserving trust boundaries", () => {
    const russian = createTranslator("ru");
    expect(russian("teams.sourceReview")).toContain("не считается доверенным");
    expect(russian("teams.sourceReview")).toContain("не запускаются автоматически");
    expect(russian("teams.permissions")).toContain("не импортируются");
    expect(russian("teams.provenanceUnverified")).toContain("Источник не проверен");
    expect(russian("teams.uncertain")).toContain("не подтверждён");
    expect(russian("teams.count", { bots: 2, groups: 1 })).toContain("ботов: 2");
  });

  it("requires explicit acceptance for routine proposals", () => {
    const russian = createTranslator("ru");
    expect(russian("routineProposal.note")).toContain("только после вашего подтверждения");
    expect(russian("routineProposal.declined")).toContain("не создавалась");
    expect(russian("routineProposal.blocked")).toContain("нельзя");
    expect(russian("routineProposal.field.preauth")).toContain("разрешение");
  });

  it("keeps knowledge sources read-only and respects source permissions", () => {
    const russian = createTranslator("ru");
    expect(russian("knowledge.readOnlyNote")).toContain("не изменяют");
    expect(russian("knowledge.notionNote")).toContain("разрешениями");
    expect(russian("knowledge.error.reference_denied")).toContain("не обходит запрет");
    expect(russian("knowledge.error.vault_unreadable")).toContain("нет разрешения");
    expect(russian("knowledge.error.reference_unknown")).toContain("не нажимайте повторно");
    expect(russian("knowledge.origin.obsidian", { path: "Notes" })).toContain("Notes");
  });


  it("translates browser teaching while preserving recording privacy", () => {
    const russian = createTranslator("ru");
    expect(russian("teach.startNote")).toContain("Записываются только");
    expect(russian("teach.startNote")).toContain("не содержимое");
    expect(russian("teach.pauseNote")).toContain("приостановите запись");
    expect(russian("teach.reviewNote")).toContain("Удалите всё");
    expect(russian("teach.step.typeSecret", { target: "Password" })).toContain("содержимое не записано");
    expect(russian("teach.needsNote", { name: "Pi" })).toContain("по-прежнему");
    expect(russian("teach.trialStarted")).toContain("запросит у вас разрешение");
    expect(russian("teach.saveFirstTrial")).toContain("пробный запуск");
    expect(russian("teach.resumeRecording", { name: "Pi", count: 7 })).toContain("7");
  });


  it("translates workflow contracts, pre-checks and budget limits accurately", () => {
    const russian = createTranslator("ru");
    expect(russian("workflows.precheck.title")).toContain("Запрос к модели не выполнялся");
    expect(russian("workflows.warning.no_acceptance")).toContain("проверка результата выполняться не будет");
    expect(russian("workflows.cap.optional")).toContain("увеличить бюджет");
    expect(russian("workflows.cap.invalid", { cap: "5.00" })).toContain("5.00");
    expect(russian("workflows.error.workflow_budget_above_contract")).toContain("не может превышать");
    expect(russian("workflows.editor.modelRule")).toContain("только чтение");
    expect(russian("workflows.editor.saveUnknown")).toContain("не создаст дубликат");
    expect(russian("workflows.outsideFolder")).toContain("только в режиме чтения");
  });


  it("translates scheduled routines while preserving timing and missed-run rules", () => {
    const russian = createTranslator("ru");
    expect(russian("routines.cronError.minimum")).toContain("5 минут");
    expect(russian("routines.once.nonexistent")).toContain("не будет автоматически перенесено");
    expect(russian("routines.once.note")).toContain("при ошибке повторного запуска не будет");
    expect(russian("routines.missedTooOld")).toContain("более 24 часов");
    expect(russian("routines.timezoneNote")).toContain("автоматически не меняется");
    expect(russian("routines.status.skipped_overlap")).toContain("предыдущий запуск не завершён");
    expect(russian("routines.timelinePoint", { bot: "Pi", task: "Отчёт", time: "09:00", status: "Готово" })).toContain("Pi");
  });

  it("preserves routine permission, budget and side-effect safeguards", () => {
    const russian = createTranslator("ru");
    expect(russian("routines.preauthNote")).toContain("нельзя разрешить заранее");
    expect(russian("routines.paidImage.note")).toContain("плату за каждую генерацию");
    expect(russian("routines.paidImage.note")).toContain("сетевом списке разрешений");
    expect(russian("routines.trialSetupNote")).toContain("будет выполнена по-настоящему");
    expect(russian("routines.trialSetupNote")).toContain("всё равно будут запрашивать подтверждение");
    expect(russian("routines.trialNote")).toContain("не сохраняется автоматически");
    expect(russian("routines.monitorNote")).toContain("только для чтения");
    expect(russian("routines.workspaceUnavailable")).toContain("Выберите её заново");
  });

  it("does not automatically repeat uncertain scheduled deliveries", () => {
    const russian = createTranslator("ru");
    expect(russian("routines.ledger.delivery.unknown")).toContain("автоматической повторной отправки не будет");
    expect(russian("routines.ledger.delivery.duplicate")).toContain("повторная отправка не выполнялась");
    expect(russian("routines.uncertain")).toContain("чтобы не отправить запрос повторно");
    expect(russian("routines.resumeRun.unavailable")).toContain("только для неудачных");
  });


  it("translates connections and imports while preserving local-only and access boundaries", () => {
    const russian = createTranslator("ru");
    expect(russian("connections.empty.body")).toContain("ничего не загружает в сеть");
    expect(russian("connections.preview.note")).toContain("только после подтверждения");
    expect(russian("connections.dialog.footer")).toContain("не получат доступ");
    expect(russian("connections.tokens.replaceNote", { connection: "Notion" })).toContain("Notion");
    expect(russian("connections.skill.deleteConfirm", { name: "Report" })).toContain("нельзя");
    expect(russian("connections.skill.editOne", { owner: "Pi", count: 2 })).toContain("2");
    expect(russian("connections.appsFoot")).toContain("остаются на этом компьютере");
    expect(russian("connections.preview.uncertain")).toContain("не повторяйте импорт");
  });


  it("translates built-in role updates without overwriting user-owned settings", () => {
    const russian = createTranslator("ru");
    expect(russian("builtin.role.permissionsNote")).toContain("только ужесточаются");
    expect(russian("builtin.role.permissionsNote")).toContain("требуют подтверждения");
    expect(russian("builtin.template.note")).toContain("не выполняются");
    expect(russian("builtin.profile.normsReplaceHint")).toContain("только правила работы");
    expect(russian("builtin.profile.normsReplaceHint")).toContain("останутся без изменений");
    expect(russian("builtin.update.fixedBot")).toContain("не изменятся");
    expect(russian("builtin.update.provenanceNone")).toContain("изменённым вами");
  });

  it("keeps imported role scripts and permission restrictions explicit", () => {
    const russian = createTranslator("ru");
    expect(russian("teams.untrusted")).toContain("не считается доверенным");
    expect(russian("teams.untrusted")).toContain("каждый запуск");
    expect(russian("teams.permissionNotes")).toContain("только ужесточать");
    expect(russian("teams.networkDropped")).toContain("не импортируются");
    expect(russian("teams.unsafe")).toContain("Импорт отклонён");
  });


  it("keeps saved website passwords and authenticator secrets hidden from Bots", () => {
    const russian = createTranslator("ru");
    expect(russian("credentials.intro")).toContain("Бот и модель никогда их не видят");
    expect(russian("credentials.totpHint")).toContain("не видит секрет");
    expect(russian("credentials.botsHint")).toContain("не видят эту запись");
    expect(russian("credentials.revealFailed")).toContain("Пароль остался скрытым");
    expect(russian("credentials.card.secretNote")).toContain("Бот не видит пароль");
    expect(russian("credentials.capture.body", { site: "example.com", account: "user" })).toContain("example.com");
  });

  it("translates encrypted access tokens and their assignment boundaries", () => {
    const russian = createTranslator("ru");
    expect(russian("connectors.secrets.subtitle")).toContain("в зашифрованном виде");
    expect(russian("connectors.secrets.valuePlaceholder")).toContain("нельзя будет просмотреть");
    expect(russian("connectors.secrets.assignment.bots")).toBe("Выбрать ботов");
    expect(russian("connectors.secrets.deleteConfirm", { name: "GITHUB_TOKEN" })).toContain("Отменить удаление нельзя");
    expect(russian("connectors.secrets.nameHint")).toContain("только заглавные латинские буквы");
  });


  it("translates computer operation indicators and user handoff states", () => {
    const russian = createTranslator("ru");
    expect(russian("computerGuard.pausedActivity")).toContain("3 секунды");
    expect(russian("computerGuard.pausedLocked")).toContain("после разблокировки");
    expect(russian("computerGuard.stopHint", { key: "Esc" })).toContain("Esc");
    expect(russian("computerHandoff.say.accessibility.darwin")).toContain("Универсальный доступ");
    expect(russian("computerHandoff.say.screen_recording.darwin")).toContain("Запись экрана");
    expect(russian("computerHandoff.say.window_minimized.win32", { app: "Editor" })).toContain("панели задач");
    expect(russian("computerHandoff.say.window_other_space.darwin", { app: "Editor" })).toContain("рабочем столе");
    expect(russian("computerHandoff.result.cancelled")).toContain("карточка отменена");
  });


  it("translates external agents while preserving sandbox and Windows warnings", () => {
    const russian = createTranslator("ru");
    expect(russian("externalAgents.privacyNote")).toContain("не читаются");
    expect(russian("externalAgents.create.accountValue", { name: "Agent", vendor: "Vendor" })).toContain("не сохраняет");
    expect(russian("externalAgents.create.runSandbox")).toContain("песочнице Pi Bot");
    expect(russian("externalAgents.create.runWindows")).toContain("непосредственно на этом компьютере");
    expect(russian("externalAgents.windows.band")).toContain("нет командной песочницы");
    expect(russian("externalAgents.unisolated.note")).toContain("за пределами песочницы Pi Bot");
    expect(russian("externalAgents.create.localPorts")).toContain("другим локальным службам");
  });

  it("keeps external agent credentials, model selection and retry status clear", () => {
    const russian = createTranslator("ru");
    expect(russian("externalAgents.memory.note")).toContain("По умолчанию");
    expect(russian("externalAgents.session.modelRefusedAtStart", { name: "Agent", id: "model-x" })).toContain("model-x");
    expect(russian("externalAgents.status.login", { name: "Agent", command: "agent login" })).toContain("agent login");
    expect(russian("errors.agent_rate_limited")).toContain("не будет отправлен автоматически повторно");
    expect(russian("errors.agent_unconfirmed")).toContain("без изоляции");
    expect(russian("externalAgents.receipt.approvalsValue", { asked: 3, allowed: 2, denied: 1 })).toContain("разрешено: 2");
  });

  it("uses grammatical Russian count labels with the available plural forms", () => {
    expect(t("receipt.chip.files", { count: 1 }, "ru")).toBe("Изменён файл: 1");
    expect(t("receipt.chip.files", { count: 2 }, "ru")).toBe("Изменено файлов: 2");
    expect(t("receipt.chip.files", { count: 5 }, "ru")).toBe("Изменено файлов: 5");
    expect(t("receipt.chip.commands", { count: 1 }, "ru")).toBe("Выполнена команда: 1");
    expect(t("receipt.chip.commands", { count: 3 }, "ru")).toBe("Выполнено команд: 3");
  });

  it("preserves missing placeholders and inserts values as plain text", () => {
    expect(t("models.testFailed")).toBe("Connection failed: {reason}");
    expect(t("models.testFailed", { reason: "$& {count} <script>" })).toBe(
      "Connection failed: $& {count} <script>",
    );
  });
});

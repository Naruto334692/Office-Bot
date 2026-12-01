import { describe, expect, it } from "vitest";
import { en, formatText, ru, zh } from "./messages.ts";
import nativeRu from "../../locales/ru.json" with { type: "json" };

describe("mobile translations", () => {
  it("keeps every phone message key available in Russian", () => {
    expect(Object.keys(ru).sort()).toEqual(Object.keys(en).sort());
    expect(Object.keys(en).sort()).toEqual(Object.keys(zh).sort());
    for (const key of Object.keys(en) as (keyof typeof en)[]) {
      expect(ru[key].trim()).not.toBe("");
      expect(ru[key].match(/\{\w+\}/g)?.sort()).toEqual(en[key].match(/\{\w+\}/g)?.sort());
    }
  });

  it("ships localized Russian iOS permission purpose strings", () => {
    const expected = [
      "NSCameraUsageDescription",
      "NSFaceIDUsageDescription",
      "NSLocalNetworkUsageDescription",
      "NSPhotoLibraryAddUsageDescription",
      "NSPhotoLibraryUsageDescription",
    ].sort();
    expect(Object.keys(nativeRu.ios).sort()).toEqual(expected);
    for (const value of Object.values(nativeRu.ios)) {
      expect(value.trim()).not.toBe("");
      expect(value).not.toContain(" / ");
    }
  });

  it("uses Russian copy for the phone navigation and display settings", () => {
    expect(ru.chat).toBe("Чаты");
    expect(ru.languageTitle).toBe("Язык");
    expect(ru.langRu).toBe("Русский");
    expect(ru.followSystem).toBe("Как в системе");
  });

  it("translates mobile approvals, offline execution and run history", () => {
    expect(ru.approvalsEmpty).toBe("Нет запросов на подтверждение");
    expect(ru.offlineRunnerOnceOnly).toContain("не могут заменить подтверждение");
    expect(ru.offlineRunnerAuthorizationUntil).toContain("{date}");
    expect(ru.yoloAskHint).toContain("Опасные действия");
    expect(ru.recordLogLimit).toContain("1 МБ");
    expect(ru.noRoutines).toContain("последние 3 дня");
    expect(formatText(ru.approvalsCount, { count: 2 })).toBe("Ожидают вашего решения: 2");
  });

  it("uses Android-specific Russian confirmation wording", async () => {
    const { androidRu } = await import("./sections/russian.ts");
    expect(androidRu.faceTitle).toContain("отпечатком пальца");
    expect(androidRu.restoreHint).toContain("кодом блокировки");
    expect(androidRu.widenNote).toContain("отпечаток пальца");
  });

  it("falls back to English for a section not yet translated", () => {
    expect(ru.offlineEntryTitle).toBe(en.offlineEntryTitle);
  });

  it("formats Russian placeholders without changing the catalog", () => {
    expect(formatText(ru.newMessages, { count: 3 })).toBe("Новых сообщений: 3");
    expect(formatText(ru.homeWaiting, { greet: "Доброе утро", count: 2 })).toBe(
      "Доброе утро, вас ждёт задач: 2",
    );
  });


  it("translates device pairing, runner scopes, offline controls and phone-data privacy copy", () => {
    expect(ru.pairTitle).toBe("Подключить компьютер");
    expect(ru.pathRelayHint).toContain("зашифрованные данные");
    expect(ru.relayHint).toContain("не может прочитать");
    expect(ru.endpointsScopeHint).toContain("область доступа");
    expect(ru.endpointsUncertain).toContain("Проверьте его");
    expect(ru.offlineRunnerAuthorizationUntil).toContain("{date}");
    expect(ru.offlineRunnerNoAuthorization).toContain("синхрониз");
    expect(ru.offlineLedgerHint).toContain("не сохраняется");
    expect(ru.phoneDataMediaHint).toContain("Координаты местоположения не передаются");
    expect(ru.phoneDataSmsHint).toContain("последние четыре цифры");
    expect(ru.phoneDataFallbackHint).toContain("последние 10 минут");
  });


  it("translates attachment limits, pending sends and to-do synchronization", () => {
    expect(ru.attachFilesHint).toContain("20 МБ");
    expect(ru.attachSkipped).toContain("32 МБ");
    expect(ru.pendingReconnecting).toContain("по порядку");
    expect(ru.approvalNotSent).toContain("проверено состояние на компьютере");
    expect(ru.todoOffline).toContain("синхронизированы");
    expect(ru.todoDroppedChanged).toContain("версия с компьютера");
    expect(ru.todosFoot).toContain("не создают автоматические напоминания");
  });


  it("translates chat controls and group execution plans without changing safety semantics", () => {
    expect(ru.folderRunnerOffline).toContain("{name}");
    expect(ru.folderHint).toContain("со следующего сообщения");
    expect(ru.restoreHint).toContain("подтвердите");
    expect(ru.unlockYolo).toContain("Разблокируйте");
    expect(ru.yoloAskHint).toContain("Опасные действия");
    expect(ru.yoloAskHint).toContain("по-прежнему");
    expect(ru.modePlanHint).toContain("ничего не изменяя");
    expect(ru.gpChip).toContain("{done}/{total}");
    expect(ru.gpNeedsYouHint).toContain("{title}");
    expect(ru.gpNeedsYouHint).toContain("{name}");
    expect(ru.gpContinueHint).toContain("не выполняя действия повторно");
    expect(ru.gpPlanStoppedBudget).toContain("бюджет исчерпан");
  });


  it("translates the system share sheet and queued handoff", () => {
    expect(ru.shareTitle).toBe("Поделиться с Pi Bot");
    expect(ru.shareFiles).toContain("{count}");
    expect(ru.shareSkipped).toContain("20 МБ");
    expect(ru.shareQueued).toContain("очередь отправки");
    expect(ru.shareNoTopic).toContain("при подключении к сети");
    expect(ru.shareFailed).toContain("Повторите попытку");
  });

  it("translates mobile file previews and browser takeover controls", () => {
    expect(ru.fileMissing).toContain("Файл");
    expect(formatText(ru.fileLoadingPercent, { percent: 42 })).toBe("Получение файла с компьютера… 42%");
    expect(ru.browserTitle).toBe("Браузер бота");
    expect(ru.browserTakeover).toBe("Перехватить управление");
    expect(ru.browserTypeSecure).toContain("не сохраняется");
  });
});

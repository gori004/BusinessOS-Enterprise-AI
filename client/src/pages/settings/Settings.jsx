import { Settings2 } from "lucide-react";

const Settings = () => {
    return (
        <main className="settings-page">
            <style>{responsiveStyles}</style>

            <header className="settings-page__header">
                <div className="settings-page__eyebrow">WORKSPACE</div>
                <h1>Settings</h1>
            </header>

            <section className="settings-page__empty-state" aria-label="Settings information">
                <div className="settings-page__icon" aria-hidden="true">
                    <Settings2 size={23} strokeWidth={1.8} />
                </div>
                <p>Manage BusinessOS settings here.</p>
            </section>
        </main>
    );
};

const responsiveStyles = `
    .settings-page,
    .settings-page * {
        box-sizing: border-box;
    }

    .settings-page {
        min-height: 100%;
        padding: 28px 32px;
        color: #172b4d;
        background: #f3f6fa;
        font-family: "Segoe UI", Arial, sans-serif;
    }

    .settings-page__header {
        margin-bottom: 22px;
    }

    .settings-page__eyebrow {
        margin-bottom: 6px;
        color: #1769aa;
        font-size: 10px;
        font-weight: 750;
        letter-spacing: 0.08em;
    }

    .settings-page__header h1 {
        margin: 0;
        color: #172b4d;
        font-size: 30px;
        font-weight: 750;
        line-height: 1.2;
    }

    .settings-page__empty-state {
        display: flex;
        min-height: 180px;
        align-items: center;
        gap: 16px;
        padding: 24px;
        border: 1px solid #dce3ec;
        border-radius: 8px;
        background: #ffffff;
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.045);
    }

    .settings-page__icon {
        display: grid;
        width: 44px;
        height: 44px;
        flex: 0 0 auto;
        place-items: center;
        border-radius: 7px;
        color: #1769aa;
        background: #eaf3fa;
    }

    .settings-page__empty-state p {
        margin: 0;
        color: #526581;
        font-size: 14px;
        line-height: 1.5;
    }

    @media (max-width: 640px) {
        .settings-page {
            padding: 22px 16px;
        }

        .settings-page__header {
            margin-bottom: 18px;
        }

        .settings-page__header h1 {
            font-size: 27px;
        }

        .settings-page__empty-state {
            min-height: 150px;
            align-items: flex-start;
            padding: 18px;
        }
    }
`;

export default Settings;

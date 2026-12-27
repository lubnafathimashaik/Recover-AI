# RecoverAI System Architecture

RecoverAI is an autonomous full-stack AI Revenue Recovery Engine designed to convert at-risk failed payment revenue into verified recovered funds through multi-rail decision intelligence, expected value optimization, and closed-loop learning.

---

## 1. System Architecture Diagram

```mermaid
flowchart TD
    subgraph Frontend["Frontend Layer (Next.js 14 + React 18 + Three.js)"]
        UI_Land["Landing Page & 3D Revenue Galaxy"]
        UI_Dash["Overview Command Center & Metrics"]
        UI_Queue["Recovery Queue (EV Prioritized)"]
        UI_Analyst["Conversational AI Analyst"]
        UI_Demo["Live Real-Time Demo Center"]
    end

    subgraph API_Gateway["API Layer (FastAPI)"]
        Router_Auth["/auth (JWT Security)"]
        Router_Tx["/transactions (CRUD)"]
        Router_Rec["/recovery & /recover (Intervention)"]
        Router_ML["/predict & /analytics"]
        Router_Demo["/demo (Batch & SSE Streams)"]
    end

    subgraph Intelligence["Decision & ML Engine"]
        Classifier["Failure Classifier (Gateway Telemetry)"]
        Model_Prob["Recovery Probability P(R | Context)"]
        Model_EV["Expected Value Engine: (Amount × P) − Cost"]
        Engine_Decision["Policy-Compliant Decision Engine"]
        Evaluator["Model Calibration & Baseline Evaluation"]
    end

    subgraph Payment_Rails["Simulated Payment Rails"]
        State_Machine["Payment State Machine & Safety Rails"]
        Sim_Provider["SimulationPaymentProvider"]
        Reconciler["State Verifier & Double-Charge Prevention"]
    end

    subgraph Persistence["Storage & Audit Layer"]
        DB_Postgres[("PostgreSQL / SQLite Database")]
        Audit_Ledger[("Append-Only Cryptographic Audit Log")]
    end

    UI_Land <-->|HTTP / REST| API_Gateway
    UI_Dash <-->|HTTP / REST| API_Gateway
    UI_Queue <-->|HTTP / REST| API_Gateway
    UI_Analyst <-->|HTTP / REST| API_Gateway
    UI_Demo <-->|SSE Stream| Router_Demo

    API_Gateway --> Intelligence
    Intelligence --> Payment_Rails
    Payment_Rails --> Persistence
    API_Gateway --> Persistence
```

---

## 2. The 7-Stage Autonomous Closed Loop

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Customer / Gateway
    participant GW as Simulated Payment Gateway
    participant Classifier as Failure Classifier
    participant ML as ML Probability Predictor
    participant EV as Expected Value Engine
    participant Policy as Merchant Policy & Decision
    participant Rail as Payment Rail Intervener
    participant Audit as Append-Only Audit Trail
    participant Learn as Feedback Calibration

    Customer->>GW: Initiates ₹25,000 Payment
    GW-->>Classifier: Payment Failed (Timeout / Drop)
    Classifier->>Classifier: Standardize Diagnostic (e.g. TEMPORARY_NETWORK)
    Classifier->>ML: Pass Context & Customer History
    ML->>EV: Compute Probability P(R) = 72.4%
    EV->>Policy: Calculate EV: ₹25,000 × 72.4% - ₹100 = ₹17,900
    Policy->>Rail: Select Optimal Action (RETRY_LATER)
    Rail->>GW: Execute Simulated Recovery Intervention
    GW->>Rail: Verify Banking Settlement State
    Rail->>Audit: Append Chronological Event
    Rail->>Learn: Store Prediction vs Realized Outcome
```

---

## 3. Payment State Safety & Reconciliation

```mermaid
stateDiagram-v2
    [*] --> INITIATED
    INITIATED --> PROCESSING
    PROCESSING --> SUCCESS: Gateway Authorized
    PROCESSING --> FAILED: Bank Declined / Timeout
    
    FAILED --> VERIFY_STATE: If Ambiguous Debit
    VERIFY_STATE --> RECONCILED: Banking Rails Verified
    
    FAILED --> RETRYING: If Low Risk & High EV
    FAILED --> APPROVAL_PENDING: If Amount >= Threshold
    
    APPROVAL_PENDING --> RETRYING: Manager Approved
    APPROVAL_PENDING --> REJECTED: Manager Rejected
    
    RETRYING --> SUCCESS: Intervened & Settled
    RETRYING --> FAILED: Intervened & Aborted
    
    SUCCESS --> [*]
    FAILED --> [*]
```

/**
 * Status display shown in the border / legend of a connected device.
 *
 * The signal strength is visualized as a number of filled bars. The exact dBm
 * value is available as tooltip. The last ping round trip time is shown as
 * text next to it.
 */
class UIHeaderStatusElement {
	static readonly SIGNAL_BAR_COUNT = 5;

	/**
	 * Minimum RSSI (dBm) for 1, 2, ... 5 filled bars.
	 */
	static readonly SIGNAL_BAR_THRESHOLDS: number[] = [-90, -80, -70, -60, -50];

	container: HTMLDivElement;
	signalIndicator: HTMLSpanElement;
	signalBars: HTMLSpanElement[];
	pingLabel: HTMLSpanElement;

	constructor() {
		this.container = HTML.CreateDivElement('header-status');

		this.signalIndicator = HTML.CreateSpanElement();
		this.signalIndicator.classList.add('signal-indicator');
		this.signalIndicator.setAttribute('role', 'img');

		this.signalBars = [];

		for (let i = 0; i < UIHeaderStatusElement.SIGNAL_BAR_COUNT; ++i) {
			const bar = HTML.CreateSpanElement();
			bar.classList.add('signal-bar');
			this.signalIndicator.appendChild(bar);
			this.signalBars.push(bar);
		}

		this.pingLabel = HTML.CreateSpanElement('ping: -');
		this.pingLabel.classList.add('header-ping');

		this.container.appendChild(this.signalIndicator);
		this.container.appendChild(this.pingLabel);
	}

	/**
	 * Updates the signal strength indicator.
	 * \param rssi signal strength in dBm.
	 */
	setSignalStrength(rssi: number) {
		const filledBars = UIHeaderStatusElement._getFilledBarCount(rssi);

		this.signalBars.forEach((bar, index) => {
			bar.classList.toggle('active', index < filledBars);
		});

		this.signalIndicator.classList.toggle('low', filledBars === 1);

		const description = UIHeaderStatusElement._getSignalDescription(filledBars);
		const info = 'Signal strength: ' + rssi + ' dBm (' + description + ')';

		this.signalIndicator.title = info;
		this.signalIndicator.setAttribute('aria-label', info);
	}

	/**
	 * Updates the ping time text.
	 * \param timeMs measured round trip time in milliseconds or a negative value when unknown.
	 */
	setPingTime(timeMs: number) {
		if (timeMs < 0) {
			this.pingLabel.innerText = 'ping: -';
			this.pingLabel.title = 'No ping response yet';
			return;
		}

		this.pingLabel.innerText = 'ping: ' + timeMs + ' ms';
		this.pingLabel.title = 'Ping round trip time: ' + timeMs + ' ms';
	}

	private static _getFilledBarCount(rssi: number) : number {
		let count = 0;

		for (const threshold of UIHeaderStatusElement.SIGNAL_BAR_THRESHOLDS) {
			if (rssi >= threshold) {
				++count;
			}
		}

		// Even a very weak signal is shown with one visible bar.
		return Math.max(count, 1);
	}

	private static _getSignalDescription(filledBars: number) : string {
		if (filledBars >= 5) {
			return 'excellent';
		}

		if (filledBars >= 4) {
			return 'good';
		}

		if (filledBars >= 3) {
			return 'fair';
		}

		if (filledBars >= 2) {
			return 'weak';
		}

		return 'very weak';
	}
}

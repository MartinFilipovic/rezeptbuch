<script lang="ts">
	import { formatCountdown } from '#lib/recipes.ts';

	let { minutes }: { minutes: number } = $props();

	type Status = 'idle' | 'running' | 'paused' | 'done';
	let status = $state<Status>('idle');
	let remaining = $state(0);
	let endAt = 0;
	let interval: ReturnType<typeof setInterval> | undefined;

	function tick() {
		remaining = (endAt - Date.now()) / 1000;
		if (remaining <= 0) {
			stop();
			status = 'done';
			alarm();
		}
	}

	function start() {
		if (status === 'idle' || status === 'done') remaining = minutes * 60;
		endAt = Date.now() + remaining * 1000;
		status = 'running';
		clearInterval(interval);
		interval = setInterval(tick, 250);
	}

	function stop() {
		clearInterval(interval);
		interval = undefined;
	}

	function pause() {
		stop();
		status = 'paused';
	}

	function reset() {
		stop();
		status = 'idle';
	}

	/** Three short beeps (Web Audio) and a vibration on phones. */
	function alarm() {
		navigator.vibrate?.([300, 150, 300, 150, 300]);
		try {
			const audio = new AudioContext();
			for (let i = 0; i < 3; i++) {
				const osc = audio.createOscillator();
				const gain = audio.createGain();
				osc.frequency.value = 880;
				gain.gain.value = 0.2;
				osc.connect(gain).connect(audio.destination);
				osc.start(audio.currentTime + i * 0.4);
				osc.stop(audio.currentTime + i * 0.4 + 0.25);
			}
		} catch {
			// no audio available: the visual hint is enough
		}
	}

	$effect(() => stop);
</script>

<span class="timer" class:done={status === 'done'} role="timer" aria-live={status === 'done' ? 'assertive' : 'off'}>
	{#if status === 'idle'}
		<button type="button" class="btn btn-small" onclick={start} title="Timer starten">⏱ {minutes} Min. Timer</button>
	{:else if status === 'done'}
		<strong>⏰ Zeit ist um!</strong>
		<button type="button" class="btn btn-small" onclick={reset}>OK</button>
	{:else}
		<strong class="time">{formatCountdown(remaining)}</strong>
		{#if status === 'running'}
			<button type="button" class="btn btn-small" onclick={pause} >Pause</button>
		{:else}
			<button type="button" class="btn btn-small" onclick={start} >Weiter</button>
		{/if}
		<button type="button" class="btn btn-small" onclick={reset} >Stopp</button>
	{/if}
</span>

<style>
	.timer {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		margin-top: 0.35rem;
	}

	.btn-small {
		min-height: 36px;
		padding: 0.2rem 0.6rem;
		font-size: 0.9rem;
	}

	.time {
		font-variant-numeric: tabular-nums;
		min-width: 3.5rem;
	}

	.done {
		color: var(--danger);
		animation: blink 1s infinite;
	}

	@keyframes blink {
		50% {
			opacity: 0.5;
		}
	}
</style>

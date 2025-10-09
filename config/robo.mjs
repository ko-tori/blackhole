// @ts-check

/**
 * @type {import('robo.js').Config}
 **/
export default {
	experimental: {
		disableBot: true
	},
	plugins: [],
	type: 'robo',
	watcher: {
		ignore: ['src/app', 'src/components', 'src/hooks']
	},
	// logger: {
	// 	level: 'debug' // This shows *all* the logs
	// }
}

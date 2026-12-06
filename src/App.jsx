{/* Video modal for bullying types */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bullying-video-modal-title"
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-[#0e273c]/70 backdrop-blur-xs p-4 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`ss-enter ${CARD} w-full max-w-2xl p-6 sm:p-7 space-y-4`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <Eyebrow>{t.about.eyebrow}</Eyebrow>
                <h3 id="bullying-video-modal-title" className="mt-1 text-xl sm:text-2xl font-extrabold text-[#0e273c]">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label={t.about.closeModal}
                className={`grid place-items-center w-10 h-10 rounded-xl text-[#0e273c] hover:bg-[#eef5f7] cursor-pointer ${FOCUS}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-[#0e273c] aspect-video shadow-md">
              <iframe
                key={activeVideo.videoId}
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?autoplay=1&mute=1&playsinline=1&rel=0`}
                title={activeVideo.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <p className={`text-xs ${TEXT_MUTED}`}>{t.about.unmuteHint}</p>
          </div>
        </div>
      )}